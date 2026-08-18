"use client";
import React, { useState, Suspense } from "react";
import { useRouter } from "next/navigation";
import GovButton from "../components/ui/GovButton";
import { LoadingState } from "../components/ui/DocumentPaper";

function FormFields() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    offerDate: "",
    empName: "",
    empAddress: "",
    position: "",
    compName: "",
    joiningDate: "",
    workLocation: "",
    salary: "",
    probation: "",
    authSignatory: "",
    authDesignation: "",
    acceptanceName: "",
    acceptanceDate: "",
  });

  const handleNext = () => {
    localStorage.setItem("employmentData", JSON.stringify(formData));
    router.push("/employment-offer-final-draft");
  };

  const set = (key: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setFormData({ ...formData, [key]: e.target.value });

  return (
    <div className="gov-main">
      <div className="gov-panel">
        <div className="gov-toolbar">
          <GovButton variant="secondary" onClick={() => router.back()}>← Back</GovButton>
        </div>
        <h2 className="gov-title">Offer Letter Details</h2>
        <p className="gov-lede">Please fill all 13 fields for the legal document.</p>
        <div className="gov-grid gov-grid-2">
          <div className="gov-field"><label htmlFor="offerDate">Offer Date</label><input id="offerDate" placeholder="Offer Date" value={formData.offerDate} onChange={set("offerDate")} /></div>
          <div className="gov-field"><label htmlFor="empName">Candidate Name</label><input id="empName" placeholder="Candidate Name" value={formData.empName} onChange={set("empName")} /></div>
          <div className="gov-field"><label htmlFor="empAddress">Candidate Address</label><input id="empAddress" placeholder="Candidate Address" value={formData.empAddress} onChange={set("empAddress")} /></div>
          <div className="gov-field"><label htmlFor="position">Position</label><input id="position" placeholder="Position" value={formData.position} onChange={set("position")} /></div>
          <div className="gov-field"><label htmlFor="compName">Company Name</label><input id="compName" placeholder="Company Name" value={formData.compName} onChange={set("compName")} /></div>
          <div className="gov-field"><label htmlFor="joiningDate">Joining Date</label><input id="joiningDate" placeholder="Joining Date" value={formData.joiningDate} onChange={set("joiningDate")} /></div>
          <div className="gov-field"><label htmlFor="workLocation">Work Location</label><input id="workLocation" placeholder="Work Location" value={formData.workLocation} onChange={set("workLocation")} /></div>
          <div className="gov-field"><label htmlFor="salary">Salary</label><input id="salary" placeholder="Salary" value={formData.salary} onChange={set("salary")} /></div>
          <div className="gov-field"><label htmlFor="probation">Probation (Months)</label><input id="probation" placeholder="Probation (Months)" value={formData.probation} onChange={set("probation")} /></div>
          <div className="gov-field"><label htmlFor="authSignatory">Signatory Name</label><input id="authSignatory" placeholder="Signatory Name" value={formData.authSignatory} onChange={set("authSignatory")} /></div>
          <div className="gov-field"><label htmlFor="authDesignation">Signatory Designation</label><input id="authDesignation" placeholder="Signatory Designation" value={formData.authDesignation} onChange={set("authDesignation")} /></div>
          <div className="gov-field"><label htmlFor="acceptanceName">Acceptance Name</label><input id="acceptanceName" placeholder="Acceptance Name" value={formData.acceptanceName} onChange={set("acceptanceName")} /></div>
          <div className="gov-field"><label htmlFor="acceptanceDate">Acceptance Date</label><input id="acceptanceDate" placeholder="Acceptance Date" value={formData.acceptanceDate} onChange={set("acceptanceDate")} /></div>
        </div>
        <GovButton variant="primary" block onClick={handleNext}>Generate Final Offer Letter →</GovButton>
      </div>
    </div>
  );
}

export default function OfferForm() {
  return (
    <Suspense fallback={<LoadingState />}>
      <FormFields />
    </Suspense>
  );
}
