import { motion } from 'framer-motion'
import { useEffect } from 'react';

const FadeInUp = {
    initial: {opacity: 0, y: 20},
    animate: {opacity: 1, y: 0},
    transition: {duration: 0.6},
};

const staggerContainer = {
    animate: {
        transition: {
            staggerChildren: 0.1,
        },
    },
};

export const Profile = () => {

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" }); 
    }, []);

    return (
        <motion.section id="profile" className="profile" initial={{opacity: 0}} animate={{opacity: 1}} transition={{duration: 0.8, delay: 0.2}}>
            <motion.div className="header-container" style={{ marginTop: '10rem' }} variants={FadeInUp} initial="initial" whileInView="animate" viewport={{once: true}}>
                <h5 className="section-title-header">ABOUT MY JOURNEY</h5>
            </motion.div>
            <motion.h2 className="section-title" variants={FadeInUp} initial="initial" whileInView="animate" viewport={{once: true}}>
                My Profile
            </motion.h2>

            <motion.div className="about-container">
                <div className="about-box image-box">
                    <div className="photo">

                    </div>
                </div>
                <div className="about-box summary-box">
                    <p>
                        Final-year Computer Science student at BINUS University, with a focus on Intelligence Systems.
                        Data Engineer Intern at PT Bank Central Asia, gaining hands-on experience in building data pipelines
                        and internal web platforms for AI solutions. 
                        <span style={{ fontWeight: '700', color: 'var(--accent-color)' }}>Proficient in Python, Docker, and Exploratory Data Analysis</span>. 
                        Proactive and driven to turn data into reliable, usable insights, with a record of 
                        <span style={{ fontWeight: '700', color: 'var(--accent-color)' }}>leading teams</span> and <span style={{ fontWeight: '700', color: 'var(--accent-color)' }}>coordinating projects</span> in student organizations.
                    </p>
                    <motion.a href="https://drive.google.com/file/d/1bATWsKp1MjRBxA6OhrBTZowWAyz6owhu/view?usp=drive_link" target="_blank" className="cv-button" whileHover={{scale:1.05}} whileTap={{scale:0.95}}>Download CV</motion.a>
                </div>
            </motion.div>

            <motion.div className="skill-container">
                <motion.div className="skill-card">
                    <div className="skill-icon" style={{ backgroundColor: 'var(--green-fade)' }}>
                        <i class="fas fa-brain" style={{ color: 'var(--green)' }}></i>
                    </div>

                    <h5>Machine Learning</h5>

                    <div className="stack-container">
                        <div className="stack">Tensorflow</div>
                        <div className="stack">Keras</div>
                        <div className="stack">PyTorch</div>
                        <div className="stack">Scikit-learn</div>
                    </div>
                </motion.div>
                <motion.div className="skill-card">
                    <div className="skill-icon" style={{ backgroundColor: 'var(--blue-fade)' }}>
                        <i class="fas fa-chart-line" style={{ color: 'var(--blue)' }}></i>
                    </div>

                    <h5>Data Analytics</h5>

                    <div className="stack-container">
                        <div className="stack">Pandas</div>
                        <div className="stack">Numpy</div>
                        <div className="stack">Matplotlib</div>
                        <div className="stack">Seaborn</div>
                    </div>
                </motion.div>
                <motion.div className="skill-card">
                    <div className="skill-icon" style={{ backgroundColor: 'var(--green-fade)' }}>
                        <i class="fas fa-code" style={{ color: 'var(--green)' }}></i>
                    </div>

                    <h5>Programming</h5>

                    <div className="stack-container">
                        <div className="stack">Python</div>
                        <div className="stack">Javascript</div>
                        <div className="stack">React</div>
                        <div className="stack">Flask</div>
                    </div>
                </motion.div>
                <motion.div className="skill-card">
                    <div className="skill-icon" style={{ backgroundColor: 'var(--blue-fade)' }}>
                        <i class="fas fa-cogs" style={{ color: 'var(--blue)' }}></i>
                    </div>

                    <h5>Tools & Platforms</h5>

                    <div className="stack-container">
                        <div className="stack">Git</div>
                        <div className="stack">Google Colab</div>
                        <div className="stack">Firebase</div>
                        <div className="stack">Figma</div>
                    </div>
                </motion.div>
            </motion.div>

            <motion.div className="header-container" style={{ marginTop: '6rem' }} variants={FadeInUp} initial="initial" whileInView="animate" viewport={{once: true}}>
                <h5 className="section-title-header">PROFESSIONAL & ORGANIZATIONAL</h5>
            </motion.div>
            <motion.h2 className="section-title" variants={FadeInUp} initial="initial" whileInView="animate" viewport={{once: true}}>
                My Experiences
            </motion.h2>
            
            <motion.div className="experience-container">
                <motion.div className="exp">
                    <motion.div className="exp-header">
                        <div className="header-wrapper">
                            <h3>Data Engineer Intern</h3>
                            <div className="date">
                                <span>Feb 2026 - Expected Feb 2027</span>
                            </div>
                        </div>
                        <h5>PT Bank Central Asia Tbk (BCA)</h5>
                    </motion.div>

                    <motion.div className="exp-content">
                        <ul className="exp-list">
                            <li>Built 5 end-to-end ETL pipelines for AI solutions, with integrated logging for monitoring, while refactoring code and project structure for maintainability.</li>
                            <li>Developed a pip-installable LLM batching library that processes 50-80k records daily.</li>
                            <li>Designed, built, and maintained 3 separate internal applications, including a Back Office system for dynamic database management and a Sandbox Platform that serves as a central hub for managing 10+ internal tools.</li>
                            <li>Initiated the migration from Svelte 4 to Svelte 5 to modernize future web development.</li>
                        </ul>
                    </motion.div>
                </motion.div>
            </motion.div>

            <motion.div className="experience-container">
                <motion.div className="exp">
                    <motion.div className="exp-header">
                        <div className="header-wrapper">
                            <h3>Sales Manager</h3>
                            <div className="date">
                                <span>Mar 2025 - Dec 2025</span>
                            </div>
                        </div>
                        <h5>Mulai.com</h5>
                    </motion.div>

                    <motion.div className="exp-content">
                        <ul className="exp-list">
                            <li>Conducted targeted outreach to over 500 companies via email and LinkedIn, averaging 5 new contacts daily to explore potential partnerships and business opportunities.</li>
                            <li>Compiled and delivered weekly progress reports tracking outreach, responses, and engagement to support strategic planning by the core team.</li>
                            <li>Collaborated with an 8-person team and utilized tools such as Apollo, HubSpot, and Google Sheets to streamline communication and data tracking.</li>
                        </ul>
                    </motion.div>
                </motion.div>
            </motion.div>

            <motion.div className="experience-container">
                <motion.div className="exp">
                    <motion.div className="exp-header">
                        <div className="header-wrapper">
                            <h3>Secretary of LDK-CP</h3>
                            <div className="date">
                                <span>Apr 2025 - Jun 2025</span>
                            </div>
                        </div>
                        <h5>HIMTI BINUS University</h5>
                    </motion.div>

                    <motion.div className="exp-content">
                        <ul className="exp-list">
                            <li>Managed and led a team of 35 committee candidates, coordinating tasks, and ensuring smooth preparation.</li>
                            <li>Oversaw proposals and documentation to support candidate development activities.</li>
                        </ul>
                    </motion.div>

                    <div className="space"></div>

                    <motion.div className="exp-header">
                        <div className="header-wrapper">
                            <h3>Secretary of LDK-P</h3>
                            <div className="date">
                                <span>Dec 2024 - Feb 2025</span>
                            </div>
                        </div>
                        <h5>HIMTI BINUS University</h5>
                    </motion.div>

                    <motion.div className="exp-content">
                        <ul className="exp-list">
                            <li>Coordinated participation for 500+ new organization members in their first training program as activists.</li>
                            <li>Handled documentation and event flow to ensure a smooth and impactful onboarding experience.</li>
                        </ul>
                    </motion.div>

                    <div className="space"></div>

                    <motion.div className="exp-header">
                        <div className="header-wrapper">
                            <h3>Vice Coordinator of Sponsorship, TECHNO 2024</h3>
                            <div className="date">
                                <span>May 2024 - Sep 2024</span>
                            </div>
                        </div>
                        <h5>HIMTI BINUS University</h5>
                    </motion.div>

                    <motion.div className="exp-content">
                        <ul className="exp-list">
                            <li>Led a 10-person internal fundraising team and successfully raised IDR 11 million to support TECHNO 2024, an event attended by 600 freshmen from the School of Computer Science.</li>
                            <li>Collaborated with the Sponsorship Coordinator to align internal and external funding strategies.</li>
                        </ul>
                    </motion.div>
                </motion.div>
                
            </motion.div>

        </motion.section>
    );
}