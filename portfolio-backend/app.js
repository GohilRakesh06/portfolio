// backend/app.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const sequelize = require('./config/database');

// Import models to ensure they are registered with Sequelize
const About = require('./models/About');
const Skill = require('./models/Skill');
const Project = require('./models/Project');
const Certification = require('./models/Certification');
const Education = require('./models/Education');
const Visit = require('./models/Visit');
const Contact = require('./models/Contact');

// Import route modules
const aboutRoute = require('./routes/about');
const skillsRoute = require('./routes/skills');
const projectsRoute = require('./routes/projects');
const certificationsRoute = require('./routes/certifications');
const educationRoute = require('./routes/education');
const visitRoute = require('./routes/visit');
const contactRoute = require('./routes/contact');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Use routes with /api prefix
app.use('/api/about', aboutRoute);
app.use('/api/skills', skillsRoute);
app.use('/api/projects', projectsRoute);
app.use('/api/certifications', certificationsRoute);
app.use('/api/education', educationRoute);
app.use('/api/visit', visitRoute);
app.use('/api/contact', contactRoute);

// Sync database and seed initial data from resume
sequelize.sync().then(async () => {
  console.log('Database synced.');

  // Seed data only if tables are empty
  if ((await About.count()) === 0) {
    await About.create({ content: 
      `Passionate IT student with a solid grasp of diverse technologies. Committed to continuous learning and staying updated with industry trends. Eager to contribute to innovative projects and embrace emerging technologies.` 
    });
  }
  if ((await Skill.count()) === 0) {
    await Skill.bulkCreate([
      { name: 'Kubernetes' },
      { name: 'Docker' },
      { name: 'Git & GitHub' },
      { name: 'Ansible' },
      { name: 'Jenkins' },
      { name: 'Python' },
      { name: 'MySQL' },
      { name: 'DevOps' },
      { name: 'Red Hat Linux Administration' },
      { name: 'Java' },
      { name: 'Terraform' },
      { name: 'Prometheus & Grafana' },
      { name: 'AWS Cloud' }
    ]);
  }
  if ((await Project.count()) === 0) {
    await Project.bulkCreate([
      {
        title: 'Automated WordPress on Azure (Terraform)',
        description: 'Provisioned Azure resources with Terraform, deployed MySQL and WordPress on RHEL9. Automated processes ensuring consistency and reducing manual intervention.',
        link: ''
      },
      {
        title: 'WordPress on Kubernetes (Multinode)',
        description: 'Deployed WordPress on a Kubernetes multi-node cluster using MySQL. Ensured high availability, scalability, and resilience through dynamic resource management.',
        link: ''
      },
      {
        title: 'CI/CD Pipeline with Jenkins',
        description: 'Implemented a CI/CD pipeline with Jenkins, integrated with Git, deployed using Docker and Kubernetes. Ensured efficient and reliable builds and stored images in Docker Hub.',
        link: ''
      },
      {
        title: 'Automated LAMP Setup',
        description: 'Provisioned 4 RHEL9 VMs in Azure with Terraform. Used Jenkins pipeline to run Terraform and Ansible from GitHub. Configured Apache on 3 VMs and MySQL on 1 VM with Ansible, deployed a website, and set up HAProxy for load balancing.',
        link: ''
      },
      {
        title: 'Kubernetes Multinode Setup (Ansible)',
        description: 'Provisioned 4 RHEL9 VMs in Azure using Terraform. Used Ansible Playbooks to configure control plane and worker nodes with Calico network, setting up a Kubernetes multi-node cluster.',
        link: ''
      }
    ]);
  }
  if ((await Certification.count()) === 0) {
    await Certification.bulkCreate([
      { name: 'DevOps Specialization', provider: 'Linux World Pvt Ltd (10/2023 - 08/2024)' },
      { name: 'Red Hat Linux System Administration', provider: 'Linux World Pvt Ltd' }
    ]);
  }
  if ((await Education.count()) === 0) {
    await Education.create({
      degree: 'B.E. in Information Technology',
      institution: 'Shantilal Shah Engineering College, Bhavnagar',
      startYear: '2021',
      endYear: '2025',
      gpa: 7.18
    });
  }
  // Ensure a Visit counter row exists
  if ((await Visit.count()) === 0) {
    await Visit.create({ count: 0 });
  }
}).catch(err => console.error('Error syncing DB:', err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

