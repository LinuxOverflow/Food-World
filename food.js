let xhr = new XMLHttpRequest();

if(!xhr){
    alert('old')
}

function execute() {
    if(xhr.readyState == 0 || xhr.readyState == 4) {
        let foodIteam = document.getElementById('foodIteam').value;
        let method = "GET";
        let url = `./foodCheck.php?iteam=${foodIteam}`;
        xhr.open(method, url);
        xhr.onreadystatechange = handleServerResponse;
        xhr.send(null);
    } else {
        setTimeout(() => {
            console.log("no ajax request was send");
            execute();
        }, 1000);
    }
}

function handleServerResponse(){
    if(xhr.readyState===4 && xhr.status===200){
        let XMLResponse = xhr.responseXML;
        console.log("Here is the XML response: ",XMLResponse);
        let XMLDocumnetElement = XMLResponse.documentElement;
        
        let message = XMLDocumnetElement.innerHTML;
        document.getElementById('output').innerHTML = `<span style="color:green">${message}</span>`;

        setTimeout(() => {
            execute();
        }, 1000);
    }
}

execute();