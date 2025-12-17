const fs = require('fs')
const http = require('http')
const url = require('url')
const { MongoClient, ObjectId } = require('mongodb')
const queryString = require('querystring')



const client = new MongoClient('mongodb://127.0.0.1:27017/')  //connected with mongodb server

const server = http.createServer(async (req, res) => {

    const db = client.db('employeedb') //database creation
    const collection = db.collection("Details") //collection creation

    let newurl = url.parse(req.url)
    console.log("requested url...", newurl);

    if (newurl.pathname == '/') {
        fs.readFile('../frontend/index.html', (error, data) => {
            if (error) {
                res.writeHead(404, { 'content-type': 'text/html' })
                return res.end("page not found")
            }
            res.writeHead(200, { 'content-type': `text/html` })
            res.write(data)
            res.end()

        })
    }

    if (newurl.pathname == '/style.css') {
        fs.readFile('../frontend/style.css', (error, data) => {
            if (error) {
                res.writeHead(404, { 'content-type': 'text/css' })
                return res.end("page not found")
            }
            res.writeHead(200, { 'content-type': `text/css` })
            res.write(data)
            res.end()
        })
    }

    if (newurl.pathname == '/frontend/employee') {
        fs.readFile('../frontend/employee.html', (error, data) => {
            if (error) {
                res.writeHead(404, { 'content-type': 'text/html' })
                return res.end("page not found")
            }
            res.writeHead(200, { 'content-type': `text/html` })
            res.write(data)
            res.end()
        })
    }


    if (newurl.pathname == '/frontend/style.css') {
        fs.readFile('../frontend/style.css', (error, data) => {
            if (error) {
                res.writeHead(404, { 'content-type': 'text/css' })
                return res.end("page not found")
            }
            res.writeHead(200, { 'content-type': `text/css` })
            res.write(data)
            res.end()
        })
    }

    if (newurl.pathname == '/submit' && req.method == 'POST') {
        let body = ''
        req.on('data', (chunks) => {
            body += chunks.toString()
            console.log(body);

        })

        req.on('end', async () => {
            const formdata = queryString.parse(body)
            collection.insertOne(formdata).then(() => {
                console.log('success');

            })
        })

        res.writeHead(301, { location: '/' })
        res.end()
    }

    if (newurl.pathname == '/index.js') {
        fs.readFile('../frontend/index.js', (error, data) => {
            if (error) {
                res.writeHead(404, { 'content-type': 'text/js' })
                return res.end("page not found")
            }
            res.writeHead(200, { 'content-type': 'text/js' })
            res.write(data)
            res.end()
        })
    }

    if (newurl.pathname == '/getemployee' && req.method == 'GET') {
        const data = await collection.find().toArray();
        const jsondata = JSON.stringify(data)

        // console.log(jsondata); 
        res.writeHead(200, { 'content-type': 'text/json' })
        res.end(jsondata)
    }
    if (newurl.pathname == '/update' && req.method == 'PUT') {
        let body = ''
        req.on('data', (chunks) => {
            body = chunks.toString()
            console.log(body);

        })
        req.on('end', async () => {
            let data = JSON.parse(body)
            let _id = new ObjectId(data.id)
            let updateData = {
                Name: data.Name,
                desig: data.desig,
                exp: data.exp,
                Salary: data.Salary
            }
            await collection.updateOne({ _id }, { $set: updateData }).then(() => {
                res.writeHead(200, { 'content-type': 'text/plain' })
                res.end('success')
            }).catch(() => {
                res.writeHead(500, { 'content-type': 'text/plain' })
                res.end("fail")
            })

        })
    }

    if(newurl.pathname=='/delete' && req.method=='DELETE'){
        let body=''
     
        req.on('data',chunks=>{
            body =chunks.toString()
            console.log(body);

            
        })
        req.on('end',()=>{
         
            let _id=new ObjectId(body)
            
             collection.deleteOne({_id}).then(()=>{
                res.writeHead(200,{'content-type':'text/plain'})
                res.end('deleted')

            }).catch(()=>{
                res.writeHead(500,{'content-type':'text/plain'})
                res.end('failed')
            })
        })
    }



})

const PORT = 3005
server.listen(PORT, () => {
    console.log(`server running at http://localhost:${PORT}`);

})