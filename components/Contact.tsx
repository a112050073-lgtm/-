import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

// 更新為您提供的 Google Apps Script 網頁應用程式網址
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyjDlP-FLtcBoENVjkUdY6DWpqW_rI4YtZKnhc44PZBWWz3r84QL35B3ZMULuMDgY4Z/exec";

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 如果網址還是預設值，提醒使用者 (現在已經填入正確網址，此檢查主要為防呆)
    if (GOOGLE_SCRIPT_URL.includes("YOUR_GOOGLE_SCRIPT")) {
      alert("請檢查程式碼中的 Google Apps Script URL 設定！");
      return;
    }

    setStatus('submitting');

    try {
      // 使用 no-cors 模式發送，這是解決 Google Apps Script CORS 問題最簡單的方法
      // 注意：no-cors 模式下，我們無法讀取回應的具體內容 (response.ok 會是 false)，
      // 但只要沒有拋出 Network Error，通常代表資料已送出。
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors", 
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      // 因為 no-cors 模式無法讀取回傳值，只要沒報錯我們就視為成功
      setStatus('success');
      setFormData({ name: '', phone: '', subject: '', message: '' });

      // 5秒後重置狀態，讓使用者看到成功訊息久一點
      setTimeout(() => setStatus('idle'), 5000);

    } catch (error) {
      console.error("Error submitting form", error);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="bg-studio-cream border-t border-studio-black py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <span className="font-script text-6xl text-studio-pink mb-2 block">Let's Talk</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold">Start a Project</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label htmlFor="name" className="text-xs font-bold uppercase tracking-widest ml-1">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={status === 'submitting'}
                className="w-full bg-transparent border-b border-studio-black py-4 px-2 focus:outline-none focus:border-studio-pink transition text-lg placeholder-studio-black/30 disabled:opacity-50"
                placeholder="Your Name"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="phone" className="text-xs font-bold uppercase tracking-widest ml-1">Phone</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                disabled={status === 'submitting'}
                className="w-full bg-transparent border-b border-studio-black py-4 px-2 focus:outline-none focus:border-studio-pink transition text-lg placeholder-studio-black/30 disabled:opacity-50"
                placeholder="0912-345-678"
              />
            </div>
          </div>

          {/* 新增主旨欄位以配合 Google Sheet 結構 */}
          <div className="space-y-2">
            <label htmlFor="subject" className="text-xs font-bold uppercase tracking-widest ml-1">Subject</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              disabled={status === 'submitting'}
              className="w-full bg-transparent border-b border-studio-black py-4 px-2 focus:outline-none focus:border-studio-pink transition text-lg placeholder-studio-black/30 disabled:opacity-50"
              placeholder="Collaboration / Inquiry"
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="message" className="text-xs font-bold uppercase tracking-widest ml-1">Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              disabled={status === 'submitting'}
              rows={4}
              className="w-full bg-transparent border-b border-studio-black py-4 px-2 focus:outline-none focus:border-studio-pink transition text-lg placeholder-studio-black/30 resize-none disabled:opacity-50"
              placeholder="Tell me about your project..."
            />
          </div>

          <div className="flex flex-col items-center pt-8 gap-4">
            <button 
              type="submit" 
              disabled={status === 'submitting'}
              className={`
                group flex items-center gap-3 px-12 py-4 rounded-full font-bold uppercase tracking-widest transition duration-300 shadow-lg 
                ${status === 'success' ? 'bg-green-600 text-white hover:bg-green-700' : 
                  status === 'error' ? 'bg-red-600 text-white hover:bg-red-700' : 
                  'bg-studio-black text-white hover:bg-studio-pink hover:text-white hover:shadow-xl'}
                disabled:opacity-70 disabled:cursor-not-allowed
              `}
            >
              {status === 'submitting' ? (
                <>Sending <Loader2 className="w-4 h-4 animate-spin" /></>
              ) : status === 'success' ? (
                <>Message Sent <CheckCircle className="w-4 h-4" /></>
              ) : status === 'error' ? (
                <>Retry <AlertCircle className="w-4 h-4" /></>
              ) : (
                <>Send Message <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition" /></>
              )}
            </button>
            
            {status === 'success' && (
              <p className="text-green-600 text-sm font-medium animate-pulse">
                Thank you! I will get back to you shortly.
              </p>
            )}
            {status === 'error' && (
              <p className="text-red-600 text-sm font-medium">
                Something went wrong. Please try again later.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;