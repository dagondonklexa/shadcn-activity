import { Section } from "@/components/common/Section"
import { Mail, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ContactInfo {
  icon: React.ReactNode
  label: string
  value: string
}

const contactInfo: ContactInfo[] = [
  {
    icon: <Mail className="h-6 w-6" />,
    label: "Email",
    value: "dagondonklexa@gmail.com",
  },
  {
    icon: <MapPin className="h-6 w-6" />,
    label: "Location",
    value: "Cebu, Philippines",
  },
  {
    icon: <Phone className="h-6 w-6" />,
    label: "Phone",
    value: "+63 9036585903",
  },
]

export function Contacts() {
  return (
    <Section>
      <div className="container mx-auto">
        <h1 className="mb-12 text-4xl font-bold">Get in touch.</h1>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Contact Information */}
          <div>
            <div className="mb-8 flex items-center gap-4">
              <div className="h-[2px] flex-1 bg-black dark:bg-white"></div>
              <span className="text-sm font-semibold whitespace-nowrap">
                CONTACT INFORMATION
              </span>
            </div>

            <div className="space-y-8">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-black text-white dark:bg-white dark:text-black">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {info.label}
                    </p>
                    <p className="font-semibold text-black dark:text-white">
                      {info.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="mb-8 flex items-center gap-4">
              <span className="text-sm font-semibold whitespace-nowrap">
                SEND A MESSAGE
              </span>
              <div className="h-[2px] flex-1 bg-black dark:bg-white"></div>
            </div>

            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="First Name"
                  className="rounded-lg border border-gray-300 bg-gray-100 px-4 py-2 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="rounded-lg border border-gray-300 bg-gray-100 px-4 py-2 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                />
              </div>

              <input
                type="email"
                placeholder="Email Address"
                className="w-full rounded-lg border border-gray-300 bg-gray-100 px-4 py-2 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
              />

              <textarea
                placeholder="Your Message"
                rows={5}
                className="w-full rounded-lg border border-gray-300 bg-gray-100 px-4 py-2 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
              />

              <div className="flex justify-center pt-4">
                <Button className="gap-2 rounded-full">Send Message →</Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Section>
  )
}
