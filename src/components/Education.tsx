
import { motion } from 'motion/react';
import { GraduationCap, BookOpen } from 'lucide-react';
import { useEducation } from '../hooks/useEducation';
import './Education.css';

function Education() {
    const { education, loading, error } = useEducation();

    return (
        <section className="education-section section-padding" id="education">
            <div className="container">
                <motion.div
                    className="section-heading"
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-eyebrow">MY QUALIFICATIONS</span>
                    <h2>
                        Education & <span>learning.</span>
                    </h2>
                    <p>
                        My academic background and foundation in computer science.
                    </p>
                </motion.div>

                {loading && (
                    <p className="education-status">Loading education...</p>
                )}

                {error && (
                    <p className="education-status">{error}</p>
                )}

                {!loading && !error && education.length === 0 && (
                    <p className="education-status">No education details available.</p>
                )}

                {!loading && !error && education.length > 0 && (
                    <div className="education-list">
                        {education.map((item, index) => (
                            <motion.article
                                className="education-card"
                                key={item.id}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.12 }}
                            >
                                <div className="education-icon">
                                    <GraduationCap size={24} />
                                </div>

                                <div className="education-content">
                                    <span className="education-year">{item.year}</span>
                                    <h3>{item.degree}</h3>
                                    <p>{item.institution}</p>
                                </div>

                                {item.percentage !== undefined && (
                                    <div className="education-score">
                                        <BookOpen size={16} />
                                        <span>{item.percentage}%</span>
                                    </div>
                                )}
                            </motion.article>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

export default Education;
