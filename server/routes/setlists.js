const router = require("express").Router()
const Setlist = require("../models/Setlist")

router.post("/", async (req, res) => {

const setlist = await Setlist.create(req.body)

res.json(setlist)

})

router.get("/:bandId", async (req,res)=>{

const setlists = await Setlist.find({
band:req.params.bandId
})

res.json(setlists)

})

router.post("/:setlistId/song/:songIndex/note", async(req,res)=>{

const setlist = await Setlist.findById(req.params.setlistId)

setlist.songs[req.params.songIndex].notes.push({
user:req.body.user,
text:req.body.text
})

await setlist.save()

res.json(setlist)

})

module.exports = router