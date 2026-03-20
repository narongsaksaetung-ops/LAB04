function sortPostsByLikes(posts) {
    return posts.slice().sort((a, b) => b.likes - a.likes);
}

// ตัวอย่างการใช้งาน
const posts = [
    { title: 'Post A', likes: 120 },
    { title: 'Post B', likes: 300 },
    { title: 'Post C', likes: 150 }
];

console.log(sortPostsByLikes(posts));
// [{ title: 'Post B', likes: 300 }, { title: 'Post C', likes: 150 }, { title: 'Post A', likes: 120 }]
