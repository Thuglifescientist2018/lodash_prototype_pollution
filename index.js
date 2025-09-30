import lodash from 'lodash';
import fs from 'fs'
import  express  from 'express';

const app = express();
app.use(express.json())

app.post("/", (req, res) => {
    const {tableHeader, tableColumn} = req.body;
    const table = {}
    lodash.set(table, tableHeader, tableColumn);

    res.json({object: {}.toString(), table})
})

const port =  3000;
app.listen(port, () => console.log("started on http://localhost:"+port))