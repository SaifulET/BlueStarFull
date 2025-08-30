import img1 from  "../assets/c12.jpeg"
import img2 from  "../assets/c22.jpeg"
import img3 from  "../assets/c32.jpeg"
import img4 from  "../assets/c42.jpeg"
import img5 from  "../assets/c52.jpeg"
import img6 from  "../assets/c62.jpeg"
import img12 from  "../assets/r1.jpeg"
import img22 from  "../assets/r2.webp"
import img32 from  "../assets/r3.jpeg"
import img42 from  "../assets/r4.jpeg"
import img52 from  "../assets/r5.webp"
import img62 from  "../assets/r6.jpeg"
import img72 from  "../assets/r7.jpeg"

import imgh1 from  "../assets/h1.webp"
import cc1 from  "../assets/cc1.webp"
import imgh2 from  "../assets/h2.jpeg"
import imgh3 from  "../assets/h3.webp"
import imgh4 from  "../assets/h4.jpeg"

import imgres11 from  "../assets/res11.jpg"
import imgres12 from  "../assets/res12.jpg"
import imgres13 from  "../assets/res13.jpg"


export const projectsData = {


  com: {
    title: "Commercial & Mixed Use",
    items: [
      {
        id: 1,
        title: "Project One",
        image:img1,
        description: 'Ryco Equipment is a 40,000 plus square foot facility located in Mountlake Terrace, Washington specifically designed and built as a state of the art equipment designer and builder of custom fish processing technology.  BlueStar was enagaged to provide design and construction services that included complex electrical and plumbing systems as well as "clean room" construction.  ',
        images: [
        cc1,
          
        ]
      },
      {
        id: 2,
        title: "Project Two",
        image: img2,
        images: [
          "/images/commercial2_1.png",
          "/images/commercial2_2.png",
        ]
      },
      {
        id: 3,
        title: "Project Two",
        image: img3,
        description:"Fauntleroy Place is a 210 unit mixed use retail/residential project located atthe gateway to the West Seattle Neighborhood.  Bluestar originally acquired the site from Hanock Fabrics.  After sucessfully lobbying the City of Seattle to abandon a public alleyway in order to create the necessary footprint, Bluestar acquired entitlements and permits for the project before selling to a third party to complete construction.  The retail portion of the building was ultimately leased to 24 Hour Fitness.  ",
       images: [
          "/images/commercial2_1.png",
          "/images/commercial2_2.png",
        ]
      },
      {
        id: 4,
        title: "Project Two",
        image: img4,
        images: [
          "/images/commercial2_1.png",
          "/images/commercial2_2.png",
        ]
      },
      {
        id: 5,
        title: "Project Two",
        image: img5,
        images: [
          "/images/commercial2_1.png",
          "/images/commercial2_2.png",
        ]
      },
      {
        id: 6,
        title: "Project Two",
        image: img6,
        children: [
          { id: 21, title: "Project Two-A", image: "/images/com2a.png" },
          { id: 22, title: "Project Two-B", image: "/images/com2b.png" },
        ],
      },
    ],
  },
  res: {
    title: "Residential Development",
    items: [
      {
        id: 1,
        title: "Project One",
        description:"Sandhurst Cove is a 132 lot residential, single family home project designed, developed and constructed by BlueStar's Residential Division.  The project was conceived in late 2006 and was fully developed and built out in record time by 2008, selling out all units within 18 months.",
        image:img12,
        images: [
          imgres11,
          imgres12,
          imgres13
        ]
      },
      {
        id: 2,
        title: "Project Two",
        image: img22,
        children: [
          { id: 21, title: "Project Two-A", image: "/images/com2a.png" },
          { id: 22, title: "Project Two-B", image: "/images/com2b.png" },
        ],
      },
      {
        id: 3,
        title: "Project Two",
        image: img32,
        children: [
          { id: 21, title: "Project Two-A", image: "/images/com2a.png" },
          { id: 22, title: "Project Two-B", image: "/images/com2b.png" },
        ],
      },
      {
        id: 4,
        title: "Project Two",
        image: img42,
        children: [
          { id: 21, title: "Project Two-A", image: "/images/com2a.png" },
          { id: 22, title: "Project Two-B", image: "/images/com2b.png" },
        ],
      },
       {
        id: 5,
        title: "Project Two",
        image: img52,
        children: [
          { id: 21, title: "Project Two-A", image: "/images/com2a.png" },
          { id: 22, title: "Project Two-B", image: "/images/com2b.png" },
        ],
      },
      {
        id: 62,
        title: "Project Two",
        image: img62,
        children: [
          { id: 21, title: "Project Two-A", image: "/images/com2a.png" },
          { id: 22, title: "Project Two-B", image: "/images/com2b.png" },
        ],
      },
      {
        id: 72,
        title: "Project Two",
        image: img72,
        children: [
          { id: 21, title: "Project Two-A", image: "/images/com2a.png" },
          { id: 22, title: "Project Two-B", image: "/images/com2b.png" },
        ],
      },
     
    ],
  },
  cus: {
    title: "Custom Home",
    items: [
      {
        id: 1,
        title: "Project One",
        image:imgh1,
        children: [
          { id: 11, title: "Project One-A", image: "/images/com1a.png" },
          { id: 12, title: "Project One-B", image: "/images/com1b.png" },
        ],
      },
      {
        id: 2,
        title: "Project Two",
        image: imgh2,
        children: [
          { id: 21, title: "Project Two-A", image: "/images/com2a.png" },
          { id: 22, title: "Project Two-B", image: "/images/com2b.png" },
        ],
      },
      {
        id: 3,
        title: "Project Two",
        image: imgh3,
        children: [
          { id: 21, title: "Project Two-A", image: "/images/com2a.png" },
          { id: 22, title: "Project Two-B", image: "/images/com2b.png" },
        ],
      },
      {
        id: 4,
        title: "Project Two",
        image: imgh4,
        children: [
          { id: 21, title: "Project Two-A", image: "/images/com2a.png" },
          { id: 22, title: "Project Two-B", image: "/images/com2b.png" },
        ],
      },
     
    ],
  },
};
