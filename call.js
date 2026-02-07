// const name = require('./index')
// const call = require('./hello')
// require('./practice')
// call(name.ife)
// call(name.taiwo)
// call(name.samuel)

// const console = require('console')
// const os = require('os')
// const { uptime } = require('process')

// const user = os.userInfo()
// console.log(user)
// console.log(`THE SYSYTME IS ${os.uptime}`)

// const { log } = require('console')
const { log } = require('console')
const http = require('http')

const server = http.createServer((req, res) => {
  if(req.url === '/') {
    res.end('YOU ARE IN HOME PAGE')
  }
console.log('Getting started')
})

server.listen(5000)