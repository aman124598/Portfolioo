import seed from '../lib/seed.cjs'

seed().then(console.log).catch(error => {
  console.error(error)
  process.exitCode = 1
})
