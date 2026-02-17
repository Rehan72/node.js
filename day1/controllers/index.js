 exports.createUser = async (req, res) => {  

   console.log(req.body);
   res.send('Created! OK!');


 }

 exports.getUserById = async (req, res) => {

   console.log(req.params.id);
   res.send(`Hello param by id ${req.params.id}!`);

 }

 exports.getUserByQuery = async (req, res) => {

   console.log(req.query);
   res.send('Query req ! ');

 }