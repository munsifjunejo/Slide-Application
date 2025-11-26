console.log('js is running')

const data =[
    {
        name: "Munsif",
        img: 'https://scontent.fkhi25-1.fna.fbcdn.net/v/t39.30808-1/494708694_666378929551555_4631349266566965402_n.jpg?stp=dst-jpg_s160x160_tt6&_nc_cat=101&ccb=1-7&_nc_sid=e99d92&_nc_ohc=4yt4xgVf4KIQ7kNvwHHrCJv&_nc_oc=AdldxRHLYWmeiuhFwjL8oZdKH7oCoM1h2-6dxy-1GDjv1Btu5KPALjD3K3HLAN6sZ1o&_nc_zt=24&_nc_ht=scontent.fkhi25-1.fna&_nc_gid=o8k0lA8kKJE0KU4-osQMLg&oh=00_AfipDAj3lWFjVPWVlsvigzp9PVHq1MvsZjx6u9u8yXXehg&oe=692CC3FE',
        jobTitle: "Web Developer",
        description: `Student of Computer Science.Currently sharpening my skills in HTML,
        CSS, and JavaScript. I create small projects to improve logic, UI, and real-world problem solving.`
    },
      {
        name: "Zubair",
        img: "https://scontent.fkhi25-1.fna.fbcdn.net/v/t39.30808-1/550214538_1509118176785065_2507565525382011246_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=107&ccb=1-7&_nc_sid=1d2534&_nc_ohc=2SIhNC6LqHUQ7kNvwHDgiPE&_nc_oc=Adn-89U77IE5fd3PmIhjAI2F-ztocNSROCTvglMcTCHfDbO2PT3z2XRLQKoJP9oj_xE&_nc_zt=24&_nc_ht=scontent.fkhi25-1.fna&_nc_gid=K6o3Ddq6fffC3l2Wsh5BXQ&oh=00_AfhTvCY0KZzAc5OuwWnvoGLttt3GmbddsmehDs--wEnZqg&oe=692CAB34",
        jobTitle: "Safety Eng",
        description: "Environmental Engineer,Studying environmental engineering with focus on sustainability and ecosystem protection. Learning wastewater treatment, soil remediation, and air quality management, Aiming to develop green solutions for a cleaner and healthier future."
    },
      {
        name: "Jamal",
        img: "https://scontent.fkhi25-1.fna.fbcdn.net/v/t39.30808-1/438082493_863975052161353_2913117725566234794_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=104&ccb=1-7&_nc_sid=e99d92&_nc_ohc=2YDHl0Uw3XIQ7kNvwEYUzSJ&_nc_oc=AdkOUP7b0elcg6jIl0Df52UQq0NJc7pTaAmb6R9U1GffR6h-cdIjhe8r0GG8OWTBqTI&_nc_zt=24&_nc_ht=scontent.fkhi25-1.fna&_nc_gid=GQ5sGINfrovbtYoGNxYhtQ&oh=00_AfhkttNzNeb_n60TosOja4lwsMGzu8JO77WZZEmbAv8z2A&oe=692CAB0B",
        jobTitle: "Accountant",
        description: "CA Student,Learning core accounting and financial management. Practicing taxation, auditing, and business reporting Passionate about real-world problem solving."
    },
      {
        name: "Qadeer",
        img: "https://scontent.fkhi25-1.fna.fbcdn.net/v/t39.30808-1/271210158_914051009500211_8378607634987925793_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=110&ccb=1-7&_nc_sid=e99d92&_nc_ohc=CF1d36X5wfUQ7kNvwEeTTXw&_nc_oc=AdlyC_oeJ3eI46QLqmtIdUYpLKwRHYjU7gIqe-NeAk5zJCI639CQjue_7khFewwskSY&_nc_zt=24&_nc_ht=scontent.fkhi25-1.fna&_nc_gid=MpswJjgIESJQ4yM2PAimXA&oh=00_Afgc5MhIugvSxVP-pz3gWTtnd_PkxmImTvFDIWT24tsLsA&oe=692CB8DC",
        jobTitle: "Manager",
        description: `Exploring the dynamic world of petroleum and gas, driven by innovation and energy solutions,Passionate about discovering efficient ways to fuel the future sustainably.Committed to excellence in the petroleum and gas industry, combining knowledge with practical skills.`
    },
     {
        name: "Aaquib",
        img: "https://scontent.fkhi25-1.fna.fbcdn.net/v/t39.30808-6/473766766_615159841032588_365987204476661454_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=833d8c&_nc_ohc=SsEpKR8O7wUQ7kNvwFNPRKq&_nc_oc=AdkK8iUbyXP1PvVsTDQPEmIoG3q-JyOREdO-yaflJ4sq3McPdT-2rMLb9L67cGw4tPE&_nc_zt=23&_nc_ht=scontent.fkhi25-1.fna&_nc_gid=pREmYvXYALfxphYdqjXz6g&oh=00_Afg-OsnfjNY3LvCn5LJobgDOvPol6aC-L-QTdKOCOTkb0Q&oe=692CC45C",
        jobTitle: "salesMan",
        description: "BBA Student,Passionate about business and management, turning ideas into successful ventures,Exploring innovative strategies to excel in the corporate world.Committed to learning, growing, and making an impact in the business industry."
    }
]

var starter = 0;

const img = document.querySelector('img');
const name = document.querySelector('h1');
const jobTitle = document.querySelector('h2');
const description = document.querySelector('p')

function dataManipulate(){
img.src = data[starter].img
name.textContent = data[starter].name
jobTitle.innerText = data[starter].jobTitle
description.innerHTML = data[starter].description
}

function previousHandler(){
    console.log("previousHandler")
   

    if(starter == 0){
        starter = data.length-1;
    }else{
        starter--;
    }

    dataManipulate()
}
function nextHandler(){
    console.log("nextHandler")
    
    if(starter == data.length-1){
        starter = 0;
    }else{
        starter++;
    }

    dataManipulate()
}
dataManipulate()
function surpriseHandler(){
    alert("🎉 Surprise! Keep shining and learning!");
}