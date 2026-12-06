import SectionHeading from "@/components/Helper/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactInfo, socialLinks } from "@/data";
import { Send } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact">
      <div className="py-28 px-4 md:px-16 bg-linear-to-b from-violet-50 via-violet-100 to-violet-200 dark:bg-linear-to-b dark:from-slate-950 dark:via-violet-950 dark:to-slate-900">
        <SectionHeading
          title_1="Get In"
          title_2="Touch"
          description="Have a project in mind or just want to say hi? i would live to hear from you!"
        />
        <div className="w-[80%] mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 max-w-5l mx-auto">
            {/* contact info */}
            <div>
              <div
                data-aos="fade-right"
                data-aos-delay="0"
                data-aos-anchor-placement="top-center"
                className="space-y-10"
              >
                <div className="">
                  <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                    Let&apos;s talk
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    I&apos;m always open to discussing a new projects, creative
                    ideas, or oportunities to be part of your vision.
                  </p>
                </div>
                <div className="space-y-4">
                  {contactInfo.map((item) => {
                    return (
                      <a
                        href={item.href}
                        key={item.label}
                        target="_blank"
                        className="flex items-center gap-4 p-4 bg-white dark:bg-slate-900 border border-violet-100 dark:border-violet-950/60 shadow-md rounded-xl hover:scale-105 transition-all duration-300 group"
                      >
                        <div className="w-10 h-10 rounded-lg bg-violet-100/70 dark:bg-slate-800 border border-violet-200 dark:border-violet-900/60 flex items-center justify-center">
                          <item.icon className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">
                            {item.label}
                          </p>
                          <p className="font-medium text-gray-900 dark:text-white">{item.value}</p>
                        </div>
                      </a>
                    );
                  })}
                </div>
                {/* social media icons */}
                <div className="flex flex-col items-center lg:items-start">
                  <h4 className="text-lg font-medium mb-4 text-gray-900 dark:text-white">Follow Me</h4>
                  <div className="flex gap-3 items-center">
                    {socialLinks.map((link) => {
                      return (
                        <a
                          href={link.href}
                          key={link.label}
                          target="_blank"
                          className="w-12 h-12 rounded-xl text-white dark:text-slate-900 bg-slate-900 dark:bg-white flex items-center justify-center hover:bg-violet-600 dark:hover:bg-violet-400 hover:scale-110 transition-all border border-violet-200 dark:border-violet-900 shadow-sm"
                        >
                          <link.icon className="w-5 h-5" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
            {/* contact form */}
            <div
              data-aos="fade-left"
              data-aos-delay="0"
              data-aos-anchor-placement="top-center"
            >
              <form className="bg-white dark:bg-slate-900 border border-violet-100 dark:border-violet-950/60 rounded-2xl p-8 space-y-6 shadow-md">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-800 dark:text-gray-200" htmlFor="name">
                      Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Your Name"
                      required
                      className="bg-white/90 dark:bg-slate-800 border-violet-200 dark:border-slate-700"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-800 dark:text-gray-200" htmlFor="email">
                      Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      placeholder="example@gmail.com"
                      required
                      className="bg-white/90 dark:bg-slate-800 border-violet-200 dark:border-slate-700"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-800 dark:text-gray-200" htmlFor="subject">
                    Subject
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    placeholder="Your Subject"
                    required
                    className="bg-white/90 dark:bg-slate-800 border-violet-200 dark:border-slate-700"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-800 dark:text-gray-200" htmlFor="message">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Type your Message here"
                    required
                    rows={5}
                    className="bg-white/90 dark:bg-slate-800 border-violet-200 dark:border-slate-700 h-40"
                  />
                </div>
                <Button
                  type="submit"
                  size={"lg"}
                  className="w-full cursor-pointer bg-violet-600 hover:bg-violet-700 text-white font-medium shadow-md transition-all"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
