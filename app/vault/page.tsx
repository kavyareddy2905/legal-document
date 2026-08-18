"use client";
import React from "react";
import { useRouter } from "next/navigation";
import GovPage from "../components/ui/GovPage";
import GovButton from "../components/ui/GovButton";
import { StatusBadge } from "../components/ui/DocumentPaper";

export default function MyVault() {
  const router = useRouter();

  const savedDocs = [
    { id: 1, name: "House Sale Deed - Banjara Hills", date: "2026-01-20", status: "Draft" },
    { id: 2, name: "Plot Gift Deed - Gachibowli", date: "2026-01-15", status: "Completed" },
  ];

  return (
    <GovPage title="My Saved Vault">
      <div className="gov-toolbar">
        <GovButton variant="secondary" onClick={() => router.push("/welcome")}>
          ← Back
        </GovButton>
      </div>
      <div className="gov-table-wrap">
        <table className="gov-table">
          <caption className="gov-sr-only">Saved legal drafts</caption>
          <thead>
            <tr>
              <th scope="col">Document</th>
              <th scope="col">Modified</th>
              <th scope="col">Status</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {savedDocs.map((doc) => (
              <tr key={doc.id}>
                <td>{doc.name}</td>
                <td>{doc.date}</td>
                <td><StatusBadge status={doc.status} /></td>
                <td><GovButton variant="secondary">View</GovButton></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GovPage>
  );
}
