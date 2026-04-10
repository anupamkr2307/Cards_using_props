import React from 'react'
import { Bookmark, User as UserIcon } from 'lucide-react'
import Card from './components/card'
import User from './components/user'   

const App = () => {
  //const arr = [10,20,30,40];

    const jobsOpenings = [
      {
        brandlogo: "https://imgs.search.brave.com/QYAH3x591XL3EwqpjzPZKUtkPVGk-LooVW60OrKmmG4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/bG9nb21ha2VyLmNv/bS93cC1jb250ZW50/L3VwbG9hZHMvMjAy/NS8wOC9Hb29nbGUt/TG9nby1IaXN0b3J5/LUV2b2x1dGlvbi1v/Zi1Hb29nbGVzLUlj/b25pYy1HLUxvZ28t/Mi0xMDI0eDU4Mi53/ZWJw",
        name: "Google",
        datePosted: "5 days ago",
        post: "Frontend Developer",
        tag1: "Full Time",
        tag2: "Junior Level",
        pay: "$45/hr",
        location: "Bangalore, India"
      },
      {
        brandlogo: "https://imgs.search.brave.com/oSwRUgHlz6_Ncqi0TbvRa4AiI9hFYKVJNbK2z6LjlXs/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzAyLzgzLzU5Lzkz/LzM2MF9GXzI4MzU5/OTMxNF9XMm1VdTN3/aDVXd0laa0NGbGZw/Q0JQRnJ6SERYZHJP/ei5qcGc",
        name: "Apple",
        datePosted: "2 weeks ago",
        post: "UI Engineer",
        tag1: "Full Time",
        tag2: "Senior Level",
        pay: "$70/hr",
        location: "Hyderabad, India"
      },
      {
        brandlogo: "https://imgs.search.brave.com/qHLSmDcwy1Z_lMUQTUaCAZgAm5s-bhifJIExfYkQOS4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzAzLzk5LzA0Lzgy/LzM2MF9GXzM5OTA0/ODI5NV9iUUN6NVY3/TTJRWlZudXYwN2x3/SHVNaVFzUjRYNm83/WC5qcGc",
        name: "Amazon",
        datePosted: "1 week ago",
        post: "Software Engineer",
        tag1: "Full Time",
        tag2: "Mid Level",
        pay: "$55/hr",
        location: "Mumbai, India"
      },
      {
        brandlogo: "https://imgs.search.brave.com/QpQQaUkD0bIAekvPR1Y9cIRFHxNbH1rwZlIsi2kz2D4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNTUv/MjEwLzg5MC9zbWFs/bC9tZXRhLWxvZ28t/c3F1YXJlLXJvdW5k/ZWQtbWV0YS1sb2dv/LW1ldGEtbG9nby1m/cmVlLWRvd25sb2Fk/LWZyZWUtcG5nLnBu/Zw",
        name: "Meta",
        datePosted: "3 days ago",
        post: "React Developer",
        tag1: "Part Time",
        tag2: "Junior Level",
        pay: "$50/hr",
        location: "Remote"
      },
      {
        brandlogo: "https://imgs.search.brave.com/bG-xPD1-pu6r_82Ng7Quwo5_-vgop94F01k_siJATSY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMTcv/Mzk2LzgxNC9zbWFs/bC9uZXRmbGl4LW1v/YmlsZS1hcHBsaWNh/dGlvbi1sb2dvLWZy/ZWUtcG5nLnBuZw",
        name: "Netflix",
        datePosted: "10 days ago",
        post: "Frontend Engineer",
        tag1: "Full Time",
        tag2: "Senior Level",
        pay: "$80/hr",
        location: "Remote"
      },
      {
        brandlogo: "https://imgs.search.brave.com/o3zClY55qgQqp3tH7V3D-PXHU7wdhUa-darEcdGurZE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/cGl4YWJheS5jb20v/cGhvdG8vMjAxNC8w/MS8wMi8yMy8zMC9t/aWNyb3NvZnQtMjM3/ODQzXzY0MC5wbmc",
        name: "Microsoft",
        datePosted: "6 days ago",
        post: "Software Developer",
        tag1: "Full Time",
        tag2: "Mid Level",
        pay: "$60/hr",
        location: "Noida, India"
      },
      {
        brandlogo: "https://imgs.search.brave.com/nXrJ-oX741aO237olx3JxZpZlkTdYcoMyiOV1L1y6K0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTM2/ODkzMDgwNy9waG90/by90ZXNsYS1zdXBl/cmNoYXJnZXItYXQt/bmlnaHQuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPUFOem8y/QTBoekxzVTJJLThT/NU1ERmZkdjVfTXhW/eUdwZ1UyTGs3dW9Z/b0k9",
        name: "Tesla",
        datePosted: "2 days ago",
        post: "Frontend Developer",
        tag1: "Full Time",
        tag2: "Junior Level",
        pay: "$48/hr",
        location: "Pune, India"
      },
      {
        brandlogo: "https://imgs.search.brave.com/17Z08VaemRypEXW6ZoaC2OUFu3e5iT08tP7EURsEw9Q/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9mYWJy/aWticmFuZHMuY29t/L3dwLWNvbnRlbnQv/dXBsb2Fkcy9BZG9i/ZS1Mb2dvLUhpc3Rv/cnktNC0xMjAweDc1/MC5wbmc",
        name: "Adobe",
        datePosted: "4 days ago",
        post: "UI/UX Engineer",
        tag1: "Part Time",
        tag2: "Senior Level",
        pay: "$65/hr",
        location: "Bangalore, India"
      },
      {
        brandlogo: "https://imgs.search.brave.com/M9XuBPTfYUy5Q0KUy3EJ7LS7U6CLRjfvLYUDzpSX6Yg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjE2/MzkyOTY1MS9waG90/by91YmVyLWlzLWRy/aXZpbmctb24tdGhl/LXJvYWQtaW4ta3Jh/a293LXBvbGFuZC1v/bi1qdWx5LTQtMjAy/NC5qcGc_cz02MTJ4/NjEyJnc9MCZrPTIw/JmM9aEZZd3YtNlZL/R0xhckdXenNCN1Vh/R1NWb3VKNEFEaFZy/c1RCR3BfbE1aTT0",
        name: "Uber",
        datePosted: "8 days ago",
        post: "Frontend Engineer",
        tag1: "Full Time",
        tag2: "Mid Level",
        pay: "$58/hr",
        location: "Gurgaon, India"
      },
      {
        brandlogo: "https://imgs.search.brave.com/DgfikBmutt8shvwYghWy_-NJgIlSLtKqsntiJRkpOUw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9haXJi/bmItc21hcnRwaG9u/ZS1zY3JlZW4tbG9z/LWFuZ2VsZXMtdXNh/LWp1bHktcGxhY2Vk/LWxhcHRvcC13b29k/ZW4tYmFja2dyb3Vu/ZC05NzUwNTc4NC5q/cGc",
        name: "Airbnb",
        datePosted: "1 day ago",
        post: "React Developer",
        tag1: "Contract",
        tag2: "Senior Level",
        pay: "$75/hr",
        location: "Remote"
      }
    ];
  
  return (
   <div className='parent'>
   {jobsOpenings.map((elem, index) => (
      <Card key={index} {...elem} />
    ))}
   </div>
  )
}

export default App
// map(): i.e:arr.map()

// ❌ sirf traverse nahi karta
// ✅ transform karta hai + new array return karta hai
// ✅ React mein: data ko UI mein convert karta hai