import React, {useState} from "react";
import {PDFDocument} from "pdf-lib";

export default function MiniBuilder(){
    
    const [imageURL, setImageURL] = useState("");

    async function exportPDF(){
        try{
            const pdfDoc = await PDFDocument.create();
            const page = pdfDoc.addPage([350,400]);
            page.moveTo(110, 200);
            page.drawText("Hello World!");

            //step 1: get raw bytes
            const pdfBytes: Uint8Array = await pdfDoc.save(); //Uint8Array

            //step 2: wrap it in a blob so browser knows it is a PDF
            const blob = new Blob([pdfBytes], {type: "application/pdf"}); //blob = binary large object

            //step 3: create a URL the browser can open/download
            const url = URL.createObjectURL(blob);

            //step 4: open in a new tab
            window.open(url);

        } catch (err) {
            console.error("Failed to export PDF", err);
        }
    }

    return (
        <div>
            {/*Image source*/}
            <div>
                <label htmlFor="imageURL">Image URL</label>
                <input 
                    type="url"
                    placeholder="https://..."
                    onChange={(event) => {setImageURL(event.target.value)}}
                />
            </div>

            {/*Base selection*/}
            <div>
                <label htmlFor="baseSize">Base size</label>
            </div>

            {/*Page selection*/}
            <div>
                <label htmlFor="page"> Page</label>
            </div>

            {/*Export*/}
            <div>
                <button
                    onClick={exportPDF}
                >
                    Export PDF
                </button>
            </div>
        </div>
    );
}