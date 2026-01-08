// src/components/ui/ContactForm.jsx
import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { FaPaperPlane, FaCheckCircle } from 'react-icons/fa';
import './UIComponents.css';

const ContactForm = () => {
    const { t } = useLanguage();

    // Form State - Konu alanı eklendi
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '', // YENİ: Konu alanı
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        // Hata varsa temizle
        if (errors[name]) {
            setErrors({ ...errors, [name]: '' });
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = t('contact.errors.nameRequired');
        }

        if (!formData.email.trim()) {
            newErrors.email = t('contact.errors.emailRequired');
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = t('contact.errors.emailInvalid');
        }

        if (!formData.subject.trim()) {
            newErrors.subject = t('contact.errors.subjectRequired');
        }

        if (!formData.message.trim()) {
            newErrors.message = t('contact.errors.messageRequired');
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (validateForm()) {
            // Gönderme simülasyonu
            setSubmitted(true);
            setTimeout(() => {
                setSubmitted(false);
                setFormData({ name: '', email: '', subject: '', message: '' });
            }, 3000);
        }
    };

    return (
        <>
            {/* Başarı Mesajı */}
            {submitted && (
                <div className="form-success-toast">
                    <FaCheckCircle /> {t('contact.successMessage')}
                </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
                {/* Ad Soyad */}
                <div className="form-group">
                    <label>{t('contact.form.name')}</label>
                    <input
                        type="text"
                        name="name"
                        placeholder={t('contact.form.namePlaceholder')}
                        value={formData.name}
                        onChange={handleChange}
                        className={errors.name ? 'input-error' : ''}
                    />
                    {errors.name && <span className="error-text">{errors.name}</span>}
                </div>

                {/* E-posta */}
                <div className="form-group">
                    <label>{t('contact.form.email')}</label>
                    <input
                        type="email"
                        name="email"
                        placeholder={t('contact.form.emailPlaceholder')}
                        value={formData.email}
                        onChange={handleChange}
                        className={errors.email ? 'input-error' : ''}
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                </div>

                {/* Konu - YENİ ALAN */}
                <div className="form-group">
                    <label>{t('contact.form.subject')}</label>
                    <input
                        type="text"
                        name="subject"
                        placeholder={t('contact.form.subjectPlaceholder')}
                        value={formData.subject}
                        onChange={handleChange}
                        className={errors.subject ? 'input-error' : ''}
                    />
                    {errors.subject && <span className="error-text">{errors.subject}</span>}
                </div>

                {/* Mesaj */}
                <div className="form-group">
                    <label>{t('contact.form.message')}</label>
                    <textarea
                        name="message"
                        rows="5"
                        placeholder={t('contact.form.messagePlaceholder')}
                        value={formData.message}
                        onChange={handleChange}
                        className={errors.message ? 'input-error' : ''}
                    ></textarea>
                    {errors.message && <span className="error-text">{errors.message}</span>}
                </div>

                <button type="submit" className="btn btn-primary submit-btn">
                    {t('contact.form.submit')} <FaPaperPlane />
                </button>
            </form>
        </>
    );
};

export default ContactForm;
