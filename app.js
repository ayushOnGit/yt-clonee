// //youtube api 
// const video = "https://www.googleapis.com/youtube/v3/videos?";
// const channel = "https://www.googleapis.com/youtube/v3/channels?";
// const api_key = "AIzaSyBKy2b5NyvpwgzYSWRzaiK-E7cD-ZsSiZ0"

// const videoContainer = document.getElementById("mainVideoContainer");


// //fetching data from youtube api
// function fetchVideos() {
//     fetch(video + new URLSearchParams({
//         key: api_key,
//         part: "snippet",
//         chart: "mostPopular",
//         maxResults: 100,
//         regionCode: "IN"
//     }))
//         .then(res => res.json()
//             .then(data => {

//                 data.item?.forEach(item => {
//                     console.log(data)

//                     getChannelIcon(item.snippet.channelId);
//                 })

//             })).catch(err => console.log(err))
// }





// function getChannelIcon(videoData) {

//     fetch(channel + "?" + new URLSearchParams({
//         key: api_key,
//         part: "snippet",
//         id: videoData.snippet.channelId
//     }))
//         .then(res => res.json())
//         .then(data => {
//             videoData.channelThumbnail =
//                 data.items[0].snippet.thumbnails.default.url;

//             makeVideoCard(videoData);
//         });
// }



// function makeVideoCard(videoData){

//     const videoCard = document.createElement("div");
//     videoCard.className = 'video'

//     videoCard.innerHTML = `
//     <img src="${videoData.snippet.thumbnails.high.url}" alt="" class="thumbnail">
//     <div class="content">
//         <img src="${videoData.channelThumbnail}" alt="channelICon" class="channel-icon">
//         <div class="info">
//             <h4 class="title">${videoData.snippet.title}</h4>
//             <p class="channel-name">${videoData.snippet.channelTitle}</p>
//         </div>
//     </div>
//     `
//   videoContainer.appendChild(videoCard);

// }


// window.onload = function () {
//     fetchVideos();
// }


// youtube api endpoints
const video = "https://www.googleapis.com/youtube/v3/videos?";
const channel = "https://www.googleapis.com/youtube/v3/channels?";
const api_key = "AIzaSyBKy2b5NyvpwgzYSWRzaiK-E7cD-ZsSiZ0";   

const videoContainer = document.getElementById("mainVideoContainer");


// Fetch most popular videos
function fetchVideos() {

    fetch(video + new URLSearchParams({
        key: api_key,
        part: "snippet",
        chart: "mostPopular",
        maxResults: 100,
        regionCode: "IN"
    }))
    .then(res => res.json())
    .then(data => {

        console.log(data);

        data.items.forEach(item => {
            getChannelIcon(item);
        });

    })
    .catch(err => console.log("Error fetching videos:", err));
}



// Fetch channel icon
function getChannelIcon(videoData) {

    fetch(channel + new URLSearchParams({
        key: api_key,
        part: "snippet",
        id: videoData.snippet.channelId
    }))
    .then(res => res.json())
    .then(data => {

        videoData.channelThumbnail =
            data.items[0].snippet.thumbnails.default.url;

        makeVideoCard(videoData);

    })
    .catch(err => console.log("Channel fetch error:", err));
}



// Create video card
function makeVideoCard(videoData){

    const videoCard = document.createElement("div");
    videoCard.className = "video";

    videoCard.innerHTML = `
        <img src="${videoData.snippet.thumbnails.high.url}" class="thumbnail">
        
        <div class="content">
            <img src="${videoData.channelThumbnail}" class="channel-icon">

            <div class="info">
                <h4 class="title">${videoData.snippet.title}</h4>
                <p class="channel-name">${videoData.snippet.channelTitle}</p>
            </div>
        </div>
    `;

    videoContainer.appendChild(videoCard);
}




window.onload = () => {
    fetchVideos();
};

