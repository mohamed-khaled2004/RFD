import { useEffect } from "react";
import Navbar from "../../Manager/1-headerSection/Navbar";
import "./Contact.css";
import Footer from "../../Manager/6-footer/Footer";
import Swal from "sweetalert2";
import img from "./conf.png";
import AOS from "aos";
import "aos/dist/aos.css";

function Contact() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: false, easing: "ease-out" });
  }, []);

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "3e5a3e04-a9fe-4264-bef0-f9fb35d4e9e3");
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: json,
      }).then((res) => res.json());

      if (res.success) {
        Swal.fire({
          icon: "success",
          title: "تم الإرسال بنجاح!",
          text: "شكرًا لتواصلك معنا ❤️",
          confirmButtonColor: "#ca8d6d",
        });
        event.target.reset();
      } else {
        Swal.fire({
          icon: "error",
          title: "حدث خطأ!",
          text: "من فضلك حاول مرة أخرى.",
          confirmButtonColor: "#ca8d6d",
        });
      }
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      Swal.fire({
        icon: "warning",
        title: "خطأ في الاتصال!",
        text: "تحقق من اتصالك بالإنترنت.",
        confirmButtonColor: "#ca8d6d",
      });
    }
  };

  return (
    <div className="w-full">
      <Navbar />
      <div className="form-section">
        <div className="impot-form" data-aos="fade-right">
          <div className="form-title" data-aos="fade-down">
            <h2 className="text-4xl font-bold mb-4">Have You any Suggestion or Queries?</h2>
            <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto">
              Mestibulum libero nisl, porta vel, scelerisque eget, malesuada at neque vivamus eget nibh.
            </p>
          </div>

          <div className="form-container" data-aos="fade-up">
            <form onSubmit={onSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="form-field" data-aos="fade-right">
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input type="text" id="name" name="name" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ca8d6d] transition-all duration-200" />
                </div>
                <div className="form-field" data-aos="fade-left">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">E-mail</label>
                  <input type="email" id="email" name="email" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ca8d6d] transition-all duration-200" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="form-field" data-aos="fade-right">
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input type="tel" id="phone" name="phone" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ca8d6d] transition-all duration-200" />
                </div>
                <div className="form-field" data-aos="fade-left">
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <input type="text" id="subject" name="subject" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ca8d6d] transition-all duration-200" />
                </div>
              </div>

              <div className="form-field" data-aos="fade-up">
                <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-2">Comment</label>
                <textarea id="comment" name="comment" required rows="6" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ca8d6d] transition-all duration-200 resize-none"></textarea>
              </div>

              <div className="form-field pt-4" data-aos="zoom-in">
                <button type="submit" style={{ background: "#044acb" }} className="w-full text-white py-4 px-6 rounded-lg font-semibold text-lg hover:bg-[#062050] transition-all duration-300 transform hover:scale-[1.02] shadow-md hover:shadow-lg">
                  SUBMIT NOW
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="impot-img" data-aos="fade-left">
          <img style={{ width: "360px" }} src={img} alt="Contact" className="h-full object-cover rounded-lg" />
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Contact;
