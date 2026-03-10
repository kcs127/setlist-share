const mongoose = require("mongoose")

const NoteSchema = new mongoose.Schema({
  user: String,
  text: String
})

const SongSchema = new mongoose.Schema({
  title: String,
  artist: String,
  spotifyId: String,
  appleId: String,
  notes: [NoteSchema]
})

const SetlistSchema = new mongoose.Schema({
  name: String,
  band: String,
  songs: [SongSchema]
})

module.exports = mongoose.model("Setlist", SetlistSchema)