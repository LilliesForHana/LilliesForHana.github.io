/* Shared by every room: connects to Firebase and loads the texts you edit in the admin (Firestore doc site/rooms). */
(function(){
var FBC={apiKey:"AIzaSyChWHKn-g8tVkTOVdvPmGpahg7kGnMhgAk",authDomain:"lillies-for-hana.firebaseapp.com",projectId:"lillies-for-hana",storageBucket:"lillies-for-hana.firebasestorage.app",messagingSenderId:"660465534584",appId:"1:660465534584:web:a1fcf4a9eaf5736e330f8d"};
window.$=function(s){return document.querySelector(s)};
window.R={v:{},id:"",
 init:function(id,cb){R.id=id;ROOMS.filter(function(r){return r.id===id})[0].fields.forEach(function(f){R.v[id+"_"+f[0]]=f[3]});
  try{firebase.initializeApp(FBC);var db=firebase.firestore();if(db.settings)db.settings({experimentalAutoDetectLongPolling:true,merge:true});
   db.doc("site/rooms").onSnapshot(function(x){if(x.exists){var d=x.data();Object.keys(d).forEach(function(k){if(k.indexOf(id+"_")===0&&typeof d[k]==="string")R.v[k]=d[k]});cb()}},function(){})}catch(e){}
  cb()},
 get:function(k){var v=R.v[R.id+"_"+k];return v===undefined?"":v},
 lines:function(k){return R.get(k).split("\n").map(function(s){return s.trim()}).filter(Boolean)}};
})();
