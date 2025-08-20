import React, { useState, useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export default function IDCardGenerator() {
  const [inputs, setInputs] = useState({
    photo: '',
    name: '',
    regNo: '',
    department: '',
    fatherName: '',
    dob: '',
    bloodGroup: '',
    mobileNo: '',
    address: ''
  });

  const cardRef = useRef(null);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setInputs(prev => ({
      ...prev,
      [name]: files ? URL.createObjectURL(files[0]) : value
    }));
  };

  const downloadImage = async () => {
    const canvas = await html2canvas(cardRef.current);
    const link = document.createElement('a');
    link.download = 'id-card.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  const downloadPDF = async () => {
    const canvas = await html2canvas(cardRef.current);
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF();
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('id-card.pdf');
  };

  return (
    <div className="flex h-screen">
      {/* Left Inputs Section */}
      <div className="w-1/2 p-6 bg-gray-100 space-y-4 overflow-y-auto flex flex-col justify-between">
        <div>
          <div>
            <label>Studnt's Photo</label><br />
            <input type="file" name="photo" accept="image/*" onChange={handleChange} />
          </div>
          <label>Student Name</label>
          <input
            type="text"
            name="name"
            placeholder="Name"
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          <label>Reg No</label>
          <input
            type="text"
            name="regNo"
            placeholder="Reg No"
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          <label>Department</label>
          <select
            name="department"
            onChange={handleChange}
            className="w-full p-2 border rounded"
          >
            <option value="Computer Science">Computer Science</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Electronics">Electronics</option>
            <option value="Mechanical Engineering">Mechanical Engineering</option>
          </select>

          <label>Father's Name</label>
          <input
            type="text"
            name="fatherName"
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          <label>Date of Birth</label>
          <input
            type="date"
            name="dob"
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          <label>Blood Group</label>
          <select
            name="bloodGroup"
            onChange={handleChange}
            className="w-full p-2 border rounded"
          >
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
          </select>
          <label>Mobile No</label>
          <input
            type="text"
            name="mobileNo"
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          <label>Address</label>
          <textarea
            name="address"
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>
        <div className="space-x-4 pt-4">
          <button
            onClick={downloadImage}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Download Image
          </button>
          <button
            onClick={downloadPDF}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            Download PDF
          </button>
        </div>
      </div>

      {/* Right Preview Section */}
      <div className="w-1/2 p-6 bg-white overflow-y-auto" ref={cardRef} style={{width:'300px',minWidth:'300px'}}>
        {/* Front Page */}
        <div className="border mb-10 shadow-xl" >
          <div className="bg-[#5D4037] text-white text-center py-2 font-bold text-lg">
            RVS College of Arts and Science
          </div>
          <div className="p-4 text-center">
            {inputs.photo && (
              <img
                src={inputs.photo}
                alt="ID"
                className="mx-auto w-24 h-24 object-cover rounded-full border"
              />
            )}
            <div className="mt-2 text-xl font-semibold">{inputs.name}</div>
            <div className="text-sm">{inputs.regNo}</div>
            <div className="text-sm">{inputs.department}</div>
          </div>
          <div className="bg-[#5D4037] text-white text-center py-2 text-xs">
            242,Trichy Road, Sulur, Coimbatore - 641 402
          </div>
        </div>

        {/* Back Page */}
        <div className="border p-4 shadow-xl">
          <div className="text-sm mb-2">
            <strong>Father's Name:</strong> {inputs.fatherName}
          </div>
          <div className="text-sm mb-2">
            <strong>Date of Birth:</strong> {inputs.dob}
          </div>
          <div className="text-sm mb-2">
            <strong>Blood Group:</strong> {inputs.bloodGroup}
          </div>
          <div className="text-sm mb-2">
            <strong>Mobile No:</strong> {inputs.mobileNo}
          </div>
          <div className="text-sm mb-2">
            <strong>Address:</strong> {inputs.address}
          </div>
          <div className="text-center text-xs mt-4 border-t pt-2">
            242,Trichy Road, Sulur, <br/>Coimbatore - 641 402
          </div>
        </div>
      </div>
    </div>
  );
}
