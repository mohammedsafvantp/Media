const jsonServer=require('json-server')

const MpServer=jsonServer.create()

const middleware=jsonServer.defaults()

const route=jsonServer.router('db.json')


const PORT=process.env.PORT  || 3000

MpServer.use(middleware)
MpServer.use(route)

MpServer.listen(PORT,()=>{
    console.log(`MP server rinning at port: ${PORT} and waiting for client server`);
    
})

