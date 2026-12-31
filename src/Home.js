import '../style.css';
import React, { useState } from 'react';
import github from '../images/github_img.png';
import linkedin from '../images/linkedin_img.png';
import foodmoodImage from '../images/foodmood_image.png';
import sparkingzeroImage from '../images/sparking-zero-image.png';
import fitnessappImage from '../images/fitness_image.png';
import csutilityextensionImage from '../images/csueimg.jpg';
import csutilityextensionImage2 from '../images/csueimg2.jpg';
import csutilityextensionImage3 from '../images/csueimg3.jpg';

const Home = () => {
  const [activeProject, setActiveProject] = useState(null);

  const showProject = (projectName) => {
    setActiveProject(projectName);
  };

  return (
    <>
      <header className="nav-header">
        <div className="nav-left">
          <button className="nav-button" onClick={() => setActiveProject(null)}>Home</button>
          <a href="https://drive.google.com/file/d/1zks-eKScHxSmb5_9L88iZO52qnNGFLEG/view?usp=sharing" target="_blank" rel="noopener noreferrer">
          <button className="nav-button">Resume</button>
          </a>
          <a href="mailto:matthewmcclure001@gmail.com">
            <button className="nav-button">Contact Me</button>
          </a>
          <div className="dropdown">
            <button className="nav-button">Projects</button>
            <div className="dropdown-content">
              <a href="#csutilityextension" onClick={() => showProject('csutilityextension')}>CS2 Utility Extension</a>
              <a href="#foodmood" onClick={() => showProject('foodmood')}>Food Mood</a>
              <a href="#sparkingzero" onClick={() => showProject('sparkingzero')}>Sparking Zero</a>
              <a href="#fitnessapp" onClick={() => showProject('fitnessapp')}>Fitness App</a>
              <a href="https://github.com/MatMcClure?tab=repositories" target="_blank" rel="noopener noreferrer">More Projects Here!</a>
            </div>
          </div>
        </div>

        <div className="nav-right">
          <a href="https://www.linkedin.com/in/matthew-mcclure-a3b2a1262/" target="_blank" rel="noopener noreferrer">
            <img src={linkedin} alt="LinkedIn profile" height={40} width={40} className="linkedin-icon" />
          </a>
          <a href="https://github.com/MatMcClure" target="_blank" rel="noopener noreferrer">
            <img src={github} alt="GitHub profile" height={30} width={30} className="github-icon" />
          </a>
        </div>
      </header>

      <main className="main-content">
      {activeProject === null && (
        <>
          <h1>Hello, my name is Matthew McClure</h1>
          <h3>and I am an aspiring Software Developer looking to begin my career</h3>
          <img
            src="https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExN2R1dWlyOWx6dGN6MThuZWQyaDN1ZjY3MnZleDF3MjhvdDZ3ZmtiZiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/xTiTnxpQ3ghPiB2Hp6/giphy.gif"
            alt="Coding animation"
            className="intro-gif"
          />
        </>
      )}
      {/*CS2 Utility Extension*/}
      {activeProject === 'csutilityextension' && (
        <section id="csutilityextension" className="project-details">
          <h2>
            Food Mood{' '}
            <a href="https://github.com/MatMcClure/Food-Mood" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>{' '}
          </h2>
          <p><strong>December 2026</strong></p>
          <ul>
            <li>Developed and launched a Google/Firefox extension that lets CS2 players search and view grenade lineups by utilizing the WebExtensions API and a side 
                panel UI. Grew an audience of over a thousand users through social media </li>
            <li>Designed a JSON-driven content pipeline on CloudFlare R2 that moved all media off the codebase to cut local storage to a minimum</li>
            <li>Implemented page-injection lightboxes with the scripting API and handled browser-specific constraints to deliver a smooth viewing experience</li>
            <li>Developed a React + TypeScript companion web app with a map carousel, search, filter by nade type and side, theme choice, and a video/image modal with 
                keyboard navigation</li>
          </ul>
          <p><strong>Tech Used:</strong> ReactJS, JavaScript, HTML, CSS</p>
          <img src={csutilityextensionImage} alt="Food Mood Screenshot" className="project-image" />
          <img src={csutilityextensionImage2} alt="Food Mood Screenshot" className="project-image" />
          <img src={csutilityextensionImage3} alt="Food Mood Screenshot" className="project-image" />
        </section>
      )}

      {/*Food Mood*/}
      {activeProject === 'foodmood' && (
        <section id="foodmood" className="project-details">
          <h2>
            Food Mood{' '}
            <a href="https://github.com/MatMcClure/Food-Mood" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>{' '}
            |{' '}
            <a href="https://foodmoodpro.netlify.app/" target="_blank" rel="noopener noreferrer">
              Website
            </a>
          </h2>
          <p><strong>June 2025</strong></p>
          <ul>
            <li>Developed an interactive meal suggestion food application, integrating OpenAI GPT-3.5/GPT-4 to generate user selected food recommendations</li>
            <li>Integrated the Yelp API to fetch and display nearby restaurants, including name, address, and rating</li>
            <li>Utilized the Pexels API to give related food images based on the GPT-generated food recommendations</li>
            <li>Stylized components with CSS which include, hover animations, grid layouts, and mobile adapted display</li>
          </ul>
          <p><strong>Tech Used:</strong> ReactJS, JavaScript, HTML, CSS</p>
          <img src={foodmoodImage} alt="Food Mood Screenshot" className="project-image" />
        </section>
      )}

      {/*Sparking Zero*/}
      {activeProject === 'sparkingzero' && (
        <section id="sparkingzero" className="project-details">
          <h2>
            Sparking Zero{' '}
            <a href="https://github.com/MatMcClure/Sparking-Zero-Rolling-Hammer" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>{' '}
            |{' '}
            <a href="https://sparkingzerotg.netlify.app/" target="_blank" rel="noopener noreferrer">
              Website
            </a>
          </h2>
          <p><strong>June 2025</strong></p>
            <ul>
              <li>Developed a web application to showcase combo tutorials in Dragon Ball Sparking Zero to help both new and experienced players</li>
              <li>Designed a responsive UI using React, JavaScript, and CSS, ensuring a seamless user-friendly experience across both desktop and mobile devices</li>
              <li>Integrated videos and custom UI components to aid users in finding the right character for them</li>
              <li>Garnered 3,000 impressions through social media, indicating user interest and visits</li>
            </ul>
          <p><strong>Tech Used:</strong> ReactJS, JavaScript, HTML, CSS</p>
          <img src={sparkingzeroImage} alt="Sparking Zero Screenshot" className="project-image" />
        </section>
      )}

      {/*Fitness App*/}
      {activeProject === 'fitnessapp' && (
        <section id="fitnessapp" className="project-details">
          <h2>
            Fitness App{' '}
            <a href="https://github.com/MatMcClure/Fitness-App" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>{' '}
          </h2>
          <p><strong>June 2025</strong></p>
            <ul>
              <li>An app which uses external APIs to search and return results for a certain exercise</li>
              <li>Implemented a search feature that allows utilizes the YouTube Search API for users to get multiple results for desired videos</li>
              <li>ExerciseDB API is used to display animations to demonstrate to users which exercise they are viewing</li>
            </ul>
          <p><strong>Tech Used:</strong> ReactJS, JavaScript, HTML, CSS</p>
          <img src={fitnessappImage} alt="Fitness App Screenshot" className="project-image" />
        </section>
      )}
      </main>
    </>
  );
};

export default Home;
