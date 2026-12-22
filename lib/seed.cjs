const { sql } = require('@vercel/postgres')
const projects = require('../data/projects.json')
const experiences = require('../data/experiences.json')

module.exports = async function seed() {
  const results = { projects: {added: 0}, experiences: {added: 0} }
  results.projects.added = await seedProjects()
  for (const e of experiences) {
    const result = await sql`INSERT INTO experiences (id,title,company,location,startDate,endDate,current,description,responsibilities)
      SELECT ${e.id}, ${e.title}, ${e.company}, ${e.location}, ${e.startDate}, ${e.endDate || null}, ${e.current}, ${e.description},
      ARRAY(SELECT json_array_elements_text(${JSON.stringify(e.responsibilities)}::json))
      WHERE NOT EXISTS (SELECT FROM experiences WHERE lower(company)=lower(${e.company}) AND startDate=${e.startDate})
      ON CONFLICT DO NOTHING`
    results.experiences.added += result.rowCount
  }
  return results
}

async function seedProjects() {
  await sql`ALTER TABLE projects ADD COLUMN IF NOT EXISTS releaseUrl TEXT`
  let added = 0
  for (const p of projects) {
    const result = await sql`INSERT INTO projects (id,title,description,technologies,githubUrl,liveUrl,releaseUrl,featured,createdAt)
      SELECT ${p.id}, ${p.title}, ${p.description}, ARRAY(SELECT json_array_elements_text(${JSON.stringify(p.technologies)}::json)),
        ${p.githubUrl}, ${p.liveUrl || null}, ${p.releaseUrl || null}, ${p.featured}, ${p.createdAt}::timestamp
      WHERE NOT EXISTS (SELECT FROM projects WHERE lower(replace(title,'-',' '))=lower(replace(${p.title},'-',' '))
        OR lower(rtrim(githubUrl,'/'))=lower(${p.githubUrl}))
      ON CONFLICT DO NOTHING`
    added += result.rowCount
  }
  return added
}

module.exports.seedProjects = seedProjects
