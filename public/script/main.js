const form = document.querySelector("#create-user");
const container = document.querySelector("#container");
const nameField = form.querySelector("#name");
const DELAY = 2000;
const DIV = "div"
const YOU = "you"
const [SELF,OTHER] = ["self", "other"];

const createEl = (type, className) => {
  const el = document.createElement(type);
  el.classList.add(className);
  return el;
};

const setMsgs = (msgElements,msgArea) => {
  msgArea.innerHTML = ""
  msgArea.append(...msgElements);
  msgArea.scrollTop = msgArea.scrollHeight;
}

const getCookie = () =>{ 
  const c = document.cookie.split(";");
  console.log(c);
  
  const index = c.findIndex(c => c.includes("name=")) 
  console.log(index);
  
  return index!==-1 ?c[index].split('=').at(-1):  '' ;
}
const populateMsgArea = (msgs, cookie,msgArea) => {
  const msgElements = msgs.map(({ name, msg }) => generateMsgs(name, cookie, msg));
  setMsgs(msgElements,msgArea)
};
const fetchMsgs = (msgArea) => {
  const cookie = getCookie();
  const id = setInterval(() => {
    fetch("/gMsgs").then((res) => (res.json()))
      .then(({ msgs }) => populateMsgArea(msgs,cookie,msgArea));
  },DELAY);
  return id;
};

const startChat = (sendBtn,typingArea) => {
  sendBtn.addEventListener("click",(e) =>{
    const msg = typingArea.value
    const name = getCookie();
    typingArea.value = ""
    fetch("/msg",{
      method:"POST",
      body: JSON.stringify({msg,name})
    })
  } )
}

const setUpChat = () => {
  container.removeChild(form);
  const msgArea = createEl("div", "msg-area");
  const typingArea = createEl("input", "msg-field");
  const sendBtn = createEl("button", "send-btn");
  sendBtn.textContent = "send";
  container.append(msgArea, typingArea, sendBtn);
  const fid = fetchMsgs(msgArea)
  startChat(sendBtn,typingArea)
};

const triggerLogin = () => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameField.value;
    nameField.value = "";

    fetch("/create", {
      method: "POST",
      body: JSON.stringify({ name }),
    }).then(setUpChat);
  });
};
window.onload = async () => {
  const name = getCookie();
  (name.length === 0) ? triggerLogin() : setUpChat();
};
const  generateMsgs = (name, cookie, msg) => {
  const [className , sender] = (name === cookie) ? [SELF , YOU] : [OTHER ,name];
  const msgElement = createEl(DIV, className);
  const nameElement = createEl(DIV,"name");
  nameElement.textContent = sender;
  msgElement.append(nameElement,msg);
  return msgElement;
}

