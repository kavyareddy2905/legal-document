"use client";
import React from 'react';
import { useRouter } from 'next/navigation';

// THE DEFAULT EXPORT IS REQUIRED TO FIX THE ERROR
export default function HouseSaleDeedInfo() {
  const router = useRouter();

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      backgroundImage: "url('/legal-bg.jpg')", 
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      padding: '20px',
      position: 'relative'
    }}>
      <div style={{ 
        backgroundColor: 'rgba(255, 255, 255, 0.98)', 
        padding: '40px', 
        borderRadius: '24px', 
        width: '95%', 
        maxWidth: '1100px', 
        boxShadow: '0 20px 50px rgba(0,0,0,0.2)',
        position: 'relative',
        zIndex: 1
      }}>
        
        {/* Navigation Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <button 
            onClick={() => router.push('/welcome')} 
            style={{ 
              padding: '10px 20px', 
              backgroundColor: '#f1f5f9', 
              color: '#475569', 
              border: 'none', 
              borderRadius: '8px', 
              cursor: 'pointer', 
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            ← Back to Search
          </button>

          <button style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #e2e8f0', background: 'white', cursor: 'pointer' }}>
            🌐 English ▾
          </button>
        </div>

        <h1 style={{ textAlign: 'center', color: '#1e293b', fontSize: '28px', marginBottom: '30px', fontWeight: '800' }}>
          SALE DEED (HOUSE) - PREVIEW
        </h1>

        {/* Scrollable Document Area with FULL TEXT [cite: 1-27] */}
        <div style={{ 
          backgroundColor: 'white', 
          border: '1px solid #e2e8f0', 
          padding: '60px', 
          height: '600px', 
          overflowY: 'auto', 
          borderRadius: '12px',
          lineHeight: '2.0',
          color: '#334155',
          fontSize: '14px',
          textAlign: 'justify',
          fontFamily: 'serif'
        }}>
          <div style={{ maxWidth: '850px', margin: '0 auto' }}>
            <p style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '18px' }}>SALE DEED</p>
            
            <p>
              THIS SALE DEED is made and executed on this ___ day of _______, _______ by:- Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. [cite: 1]
            </p>

            <p>
              AADHAR NO.__________________.(Hereinafter called the VENDOR) of the first part. [cite: 2]
            </p>

            <p>
              IN FAVOUR OF Mr/Mrs ______________________ S/O or D/O or W/O _______________________, AGED ___ YEARS, OCCUPATION: ________________, R/O H.NO.__________________________. AADHAR NO.__________________. [cite: 3]
            </p>

            <p>
              (Hereinafter called the VENDEE) of the Second part. Contd..2-2- The terms The Vendor and Vendee herein used shall wherever the context so admits mean and include their executors, successors, legal representatives, administrators and assignees etc., as the parties themselves. [cite: 4]
            </p>

            <p>
              WHEREAS the VENDOR is the absolute Owner of the absolute Owner of House bearing No._____________, Assessment No. ______________, Consisting of ________________________________________, admeasuring an area of _______ Sq.Yards, or equivalent to ____________ Sq.Mtrs., With R.C.C/Non R.C.C.Roof area of ______ Sft., Situated at _______________________________________, and more fully described schedule hereto. [cite: 5]
            </p>

            <p>
              Having purchased the same Vide a Registered Sale Deed. Doct.No.______/______, Registered at S.R.O.Bhongir and since then the VENDOR is in the Possession and absolute enjoyment thereof. The Property stands in municipal records on the name of VENDOR. [cite: 6, 7]
            </p>

            <p>
              AND WHEREAS the Vendor has offered to sell the above said Schedule mentioned property, free from all encumbrances, for a total consideration of Rs.__________/- for his/her family necessities and Private affairs and the Purchaser agreed to purchase the same for the said consideration WHEREAS the VENDOR has already received from the said VENDEE the said consideration of Rs.___________/- (Rupees. ___________________________________________ ONLY) the receipt of which the Vendor hereby admits and acknowledges the same. [cite: 8]
            </p>

            <p>
              NOW THEREFORE this DEED OF SALE witnesses that in pursuance of the said agreement, and in consideration of the sum of Rs.____________/- already received by the Vendor from the VENDEE the said VENDOR as absolute owner of the said property described in the schedule hereto does hereby sell transfer, convey and assign free from encumbrances all the said property to hold the same to the said VENDEE as absolute owner together with appurtenances belonging hereto and all the estate, right, title, interest and claim whatsoever of the VENDOR in or to the said property hereby conveyed. [cite: 9]
            </p>

            <p>
              The VENDEE shall hold and enjoy the same as absolute owner. [cite: 10] THE VENDOR hereby covenants with the VENDEE as follows: The said house shall be entered into and upon by the VENDEE who shall hold and enjoy the same as absolute owner without any interruption from the VENDOR or his/her legal heirs and any persons claiming through the VENDOR. [cite: 11]
            </p>

            <p>
              The VENDOR has already given vacant, physical possession of the said house to the VENDEE. Contd..3-3- The VENDOR has paid all taxes etc., payable on the said property up to date and the VENDEE will have to pay such taxes etc., payable hereafter. [cite: 12, 13]
            </p>

            <p>
              The Property is free from all encumbrances, charges, mortgages, prior agreements of sale or lease hold or court attachments and it is not subject to any other litigation. The previous title deeds relating to the said property hereby handed over to the VENDEE. [cite: 14, 15]
            </p>

            <p>
              The VENDOR hereby agrees to co-operate with the VENDEE to get the title of the said property changed in the name of the VENDEE in Revenue/Grampanchayath/Municipal Records. [cite: 16]
            </p>

            <p>
              The VENDOR does hereby further agree with the VENDEE at all times hereafter at the cost of the VENDEE to do and execute all such lawful acts deeds and things for further and more perfectly assuring the said property to the VENDEE according to the true intent and meaning of this Deed. [cite: 17]
            </p>

            <p>
              The VENDOR does hereby agrees to keep indemnified the VENDEE from and against all losses, costs, damages and expenses which the VENDEE may sustain by reason of anybody claiming to the said property or due to any defect in title of VENDOR. [cite: 18]
            </p>

            <p>
              The VENDOR further declares that the schedule Property is not attracted by the provisions of A.P.Plot Reforms (Ceiling on Agricultural Holdings) Act.No.1 of 1973. [cite: 19]
            </p>

            <p style={{ fontWeight: 'bold', marginTop: '30px' }}>SCHEDULE OF THE PROPERTY</p>
            <p>
              All That The House bearing No._____________, Assessment No. ______________, Consisting of ________________________________________, admeasuring an area of _______ Sq.Yards, or equivalent to ____________ Sq.Mtrs., With R.C.C/Non R.C.C.Roof area of ______ Sft., Situated at _______________________________________. [cite: 19]
            </p>

            <p>
              (And Plan Enclosed Herewith). BOUNDARIES AS FOLLOWS: [cite: 20] <br />
              NORTH : <br />
              SOUTH : <br />
              EAST : <br />
              WEST : 
            </p>

            <p style={{ marginTop: '30px', fontWeight: 'bold' }}>Contd..4-4- ANNEXURE-IA</p>
            <p>
              Description of the property: House bearing No._________________, Assessment No. ______________, Situated at ________________________________________. [cite: 20]
              <br />a) Nature of Roof : R.C.C/Non Roof [cite: 21]
              <br />b) Type of Structure : Pillars/Walls only. [cite: 21]
              <br />c) Age of the Building : (____ years) [cite: 22]
              <br />d) Municipal Tax per Annum : Rs.____/- [cite: 22]
            </p>

            <p>
              The Market Value of the property Under Rule (3) Main Statement Sq.Yards/Sft. M.V.per Sq.yard/per Sft. I do hereby declare that above sated is true to the best of my knowledge and belief. [cite: 22]
            </p>

            <p style={{ marginTop: '40px' }}>
              IN WITNESS WHEREOF THE VENDOR and THE VENDEE hereunder unto has/have set his/her/their hand/s to this DEED OF SALE with free will and sound mind and after above contents having been the read over and explained in her language on the day, month and the year first above mentioned in the presence of the following witnesses: [cite: 23]
            
            1. ___________________________ (Signature) <br />
            2. ___________________________ (Signature)
            </p>

            <div style={{ marginTop: '40px', display: 'flex', justifyContent: 'space-between' }}>
              <p> (SIGNATURE OF THE VENDOR)</p>
              <p>(SIGNATURE OF THE VENDEE)</p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '30px', textAlign: 'center' }}>
          <button 
            onClick={() => router.push('/house-sale-deed-form')}
            style={{ 
              padding: '15px 40px', 
              backgroundColor: '#3b82f6', 
              color: 'white', 
              border: 'none', 
              borderRadius: '12px', 
              fontSize: '18px', 
              fontWeight: 'bold', 
              cursor: 'pointer'
            }}
          >
            Continue to Fill Details
          </button>
        </div>
      </div>
    </div>
  );
}