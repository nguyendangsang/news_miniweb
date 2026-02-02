"use client";

import { useState, useEffect, useRef } from 'react';
import styles from './TextToSpeech.module.css';

export default function TextToSpeech({ content }) {
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [supported, setSupported] = useState(false);
    const utteranceRef = useRef(null);

    useEffect(() => {
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
            setSupported(true);
        }
    }, []);

    // Clean up text content (remove HTML tags)
    const getTextContent = (htmlContent) => {
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = htmlContent;
        return tempDiv.textContent || tempDiv.innerText || '';
    };

    const handleSpeak = () => {
        if (!supported) return;

        const synth = window.speechSynthesis;

        if (isSpeaking && !isPaused) {
            synth.pause();
            setIsPaused(true);
            return;
        }

        if (isPaused) {
            synth.resume();
            setIsPaused(false);
            return;
        }

        const text = getTextContent(content);
        const utterance = new SpeechSynthesisUtterance(text);
        utteranceRef.current = utterance;

        // Try to select a Vietnamese voice
        const voices = synth.getVoices();
        const vnVoice = voices.find(voice => voice.lang.includes('vi'));
        if (vnVoice) {
            utterance.voice = vnVoice;
        }

        utterance.lang = 'vi-VN';
        utterance.rate = 1.0;

        utterance.onend = () => {
            setIsSpeaking(false);
            setIsPaused(false);
        };

        synth.speak(utterance);
        setIsSpeaking(true);
    };

    const handleStop = () => {
        if (!supported) return;
        const synth = window.speechSynthesis;
        synth.cancel();
        setIsSpeaking(false);
        setIsPaused(false);
    };

    if (!supported) return null;

    return (
        <div className={styles.container}>
            <button
                onClick={handleSpeak}
                className={`${styles.btn} ${isSpeaking && !isPaused ? styles.active : ''}`}
                title={isSpeaking && !isPaused ? "Tạm dừng" : "Đọc bài viết"}
            >
                {isSpeaking && !isPaused ? (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
                    </svg>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z" />
                    </svg>
                )}
                {isSpeaking && !isPaused ? 'Tạm dừng' : (isPaused ? 'Tiếp tục' : 'Nghe bài viết')}
            </button>

            {isSpeaking && (
                <button onClick={handleStop} className={`${styles.btn} ${styles.stopBtn}`} title="Dừng hẳn">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 7.5A2.25 2.25 0 0 1 7.5 5.25h9a2.25 2.25 0 0 1 2.25 2.25v9a2.25 2.25 0 0 1-2.25 2.25h-9a2.25 2.25 0 0 1-2.25-2.25v-9Z" />
                    </svg>
                </button>
            )}
        </div>
    );
}
