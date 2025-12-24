const Section = document.getElementById('section')

const ApiFunction = ()=>{
    fetch('https://picsum.photos/v2/list')
    .then(res=>res.json())
    .then(data=>{
        console.log(data);
        data.forEach((newData)=>{
            const newContainer = document.createElement('div')
            newContainer.classList.add("images")

            const newImg = document.createElement('img')
            newImg.src = newData.download_url
            newContainer.appendChild(newImg)

            const newp = document.createElement('p')
            newp.textContent = newData.author
            newContainer.appendChild(newp)
            Section.appendChild(newContainer)
        })
        
    })
    .catch(err => {
        console.log('Error 505!');
    })
}
ApiFunction();