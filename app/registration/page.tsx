import React from "react";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle, CheckCircle2, Mail, Phone } from "lucide-react";

export const metadata = {
  title: "Registration | ROCV-AI 2027",
  description: "Registration information for ROCV-AI 2027 conference",
};

const REGISTRATION_LINK = "https://forms.gle/d4pkqmieErQGbLiS7";

export default function RegistrationPage() {
  return (
    <div className="page-container">
      <h1 className="section-title">Registration Information</h1>
      <Separator className="w-24 h-1 mx-auto my-4 bg-conference-primary" />

      <div className="max-w-4xl mx-auto">
        {/* Registration Message */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-conference-primary/10 rounded-full mb-4">
            <AlertCircle className="h-5 w-5 text-conference-primary" strokeWidth={1.6} />
          </div>
          <p className="text-lg text-gray-700">
            Registration deadline is <span className="font-semibold">Jan 03, 2027</span>.
            Conference dates: <span className="font-semibold">Jan 6-7, 2027</span>.
          </p>
        </div>

        {/* Registration Fees */}
        <section className="mb-12">
          <h2 className="section-subtitle mb-6 text-center">Registration Fees</h2>

          <Card className="border-t-4 border-t-conference-primary mb-6">
            <CardContent className="p-8 text-center">
              <p className="text-2xl font-semibold text-conference-primary">
                No Registration Fee
              </p>
            </CardContent>
          </Card>

          <div className="bg-gray-50 p-4 rounded-md text-sm text-gray-600 space-y-1">
            <p>* UG/PG/Research scholars must attach a letter from HOD/Dean/Principal/Research Guide verifying full-time status</p>
            <p>* At least one author must register and present the paper to include it in the proceedings</p>
            <p>* Multiple authors of the same paper must register separately</p>
          </div>
        </section>

        {/* Registration Includes */}
        <section className="mb-12">
          <h2 className="section-subtitle mb-6">Registration Includes</h2>
          <Card>
            <CardContent className="p-6">
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle2 className="text-conference-primary mt-0.5 mr-3 h-4 w-4 flex-shrink-0" strokeWidth={1.75} />
                  <span>Access to all technical sessions and keynote talks</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="text-conference-primary mt-0.5 mr-3 h-4 w-4 flex-shrink-0" strokeWidth={1.75} />
                  <span>Certificate of participation</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="text-conference-primary mt-0.5 mr-3 h-4 w-4 flex-shrink-0" strokeWidth={1.75} />
                  <span>Conference proceedings with ISBN</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="text-conference-primary mt-0.5 mr-3 h-4 w-4 flex-shrink-0" strokeWidth={1.75} />
                  <span>Consideration for publication in Scopus indexed journal (with APC if applicable)</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* Registration Link */}
        <div className="text-center mb-12">
          <a href={REGISTRATION_LINK} target="_blank" rel="noopener noreferrer">
            <Button className="bg-conference-primary hover:bg-conference-primary/90 text-white py-6 px-8 text-lg">
              Register Now for ROCV-AI 2027
            </Button>
          </a>
          <p className="text-sm text-gray-600 mt-3">
            Registration Link:{" "}
            <a
              href={REGISTRATION_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="text-conference-primary hover:underline font-medium break-all"
            >
              {REGISTRATION_LINK}
            </a>
          </p>
        </div>

        {/* Contact for Registration */}
        <section>
          <h2 className="section-subtitle mb-6">Contact for Registration</h2>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-conference-accent mb-1">
                    Convener
                  </p>
                  <h3 className="font-medium text-lg mb-3">Dr. A. Kiran Kumar</h3>
                  <p className="text-gray-700 flex items-center mb-1.5">
                    <Phone className="mr-2 h-4 w-4 text-conference-primary flex-shrink-0" strokeWidth={1.6} />
                    9703332849
                  </p>
                  <p className="text-gray-700 flex items-center">
                    <Mail className="mr-2 h-4 w-4 text-conference-primary flex-shrink-0" strokeWidth={1.6} />
                    <a href="mailto:dr.kirankumar@klh.edu.in" className="hover:underline">
                      dr.kirankumar@klh.edu.in
                    </a>
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-conference-accent mb-1">
                    Co-Convener
                  </p>
                  <h3 className="font-medium text-lg mb-3">Mr. Dayarnab Baidya</h3>
                  <p className="text-gray-700 flex items-center mb-1.5">
                    <Phone className="mr-2 h-4 w-4 text-conference-primary flex-shrink-0" strokeWidth={1.6} />
                    6909949737
                  </p>
                  <p className="text-gray-700 flex items-center">
                    <Mail className="mr-2 h-4 w-4 text-conference-primary flex-shrink-0" strokeWidth={1.6} />
                    <a href="mailto:dayarnabbaidya@klh.edu.in" className="hover:underline">
                      dayarnabbaidya@klh.edu.in
                    </a>
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardContent className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-conference-accent mb-4">
                  Co-Ordinators
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-medium text-lg mb-2">Dr. V Venu Balaji</h3>
                    <p className="text-gray-700 flex items-center mb-1.5">
                      <Phone className="mr-2 h-4 w-4 text-conference-primary flex-shrink-0" strokeWidth={1.6} />
                      9900285046
                    </p>
                    <p className="text-gray-700 flex items-center">
                      <Mail className="mr-2 h-4 w-4 text-conference-primary flex-shrink-0" strokeWidth={1.6} />
                      <a href="mailto:venu.vinnakota@klh.edu.in" className="hover:underline">
                        venu.vinnakota@klh.edu.in
                      </a>
                    </p>
                  </div>

                  <div>
                    <h3 className="font-medium text-lg mb-2">Dr. Ankita Dixit</h3>
                    <p className="text-gray-700 flex items-center">
                      <Mail className="mr-2 h-4 w-4 text-conference-primary flex-shrink-0" strokeWidth={1.6} />
                      <a href="mailto:drankitadixit@klh.edu.in" className="hover:underline">
                        drankitadixit@klh.edu.in
                      </a>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
