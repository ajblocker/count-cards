"use strict";

const albumCollection = [
  {
    id: 2125,
    title: "Use Your Illusion",
    artist: "Guns N' Roses",
    tracks: ["November Rain", "Don't Cry"],
  },

  {
    id: 1678,
    title: "A Night at the Opera",
    artist: "Queen",
    tracks: [],
  },

  {
    id: 2975,
    title: "1999",
    artist: "Prince",
    tracks: ["1999", "Little Red Corvette"],
  },

  {
    id: 1458,
    title: "Appetite for Destruction",
    artist: "Guns N' Roses",
  },

  {
    id: 3590,
    title: "School's Out",
  },

  {
    id: 3257,
    title: "Space Oddity",
  },

  {
    id: 1257,
    title: "Transformer",
    artist: "Lou Reed",
    tracks: ["Vicious", "Perfect Day", "Walking on the Wild Side"],
  },
];

/**
 * Returns an array of titles of all the albums in albumCollection
 * @returns {array} - an array of titles of all the albums in albumCollection
 */
function getAllTitles() {
  //create a variable
  //map over album collection with arrow function
  return albumCollection.map((album) => album.title);
  //only return album.title
  //return new variable created
}
//uncomment following test code after implementing the function
console.log(getAllTitles());

/**
 * Returns albums of the artist in albumCollection
 * @param {string} artist - name of an artist
 * @returns an array of albums of the specified artist in albumCollection
 */
function getAlbumsByArtist(artist) {
  //same thing as title but get artists
  //use filter method album.artist === artist
  const albumArtist = albumCollection.filter(
    (album) => album.artist === artist,
  );
  //return new variable created
  return albumArtist;
}
//uncomment following test code after implementing the function
console.log(getAlbumsByArtist("Queen"));
console.log(getAlbumsByArtist("Guns N' Roses"));
console.log(getAlbumsByArtist("ABBA"));

/**
 * Returns the album with the specified track
 * @param {string} track - name of a track
 * @returns an album object with the specified track
 */
function getAlbumWithTrack(track) {
  //find particular track
  const albumTrack = albumCollection.find(function (album) {
    //use includes to check if property exists
    return album.tracks?.includes(track);
  });
  //check if property exist on object
  return albumTrack ?? "Not found";
}
//uncomment following test code after implementing the function
console.log(getAlbumWithTrack("Little Red Corvette"));
console.log(getAlbumWithTrack("November Rain"));
console.log(getAlbumWithTrack("perfect day"));

/**
 * Updates the album with the specified id.
 * @param {*} id - id of an album
 * @param {*} prop - name of a property
 * @param {*} value - new value for the property
 */
function updateAlbum(id, prop, value) {
  const findAlbum = albumCollection.find(function (album) {
    return album.id === id;
  });
  //   if (prop != album.tracks && value != "") {
  //     album[prop] = value;
  //   }
  //   if (album[id].hasOwnProperty("tracks")) {
  //     album[id].tracks = [];
  //   }
  //   if (prop === album.track && value != "") {
  //     album[id].tracks.push(value);
  //   }
  //   if (value === "") {
  //     delete album[id][prop];
  //   }

  console.log(findAlbum);
}
//uncomment following test code after implementing the function
console.log(updateAlbum(3590, "artist", "Alice Cooper"));
console.log(updateAlbum(3590, "tracks", "School's Out"));
console.log(updateAlbum(2125, "artist", ""));
console.log(updateAlbum(1678, "tracks", "Bohemian Rhapsody"));
console.log(updateAlbum(2975, "tracks", "Free"));
console.log(updateAlbum(1257, "tracks", ""));
console.log(updateAlbum(3257, "artist", "David Bowie"));
console.log(albumCollection);
