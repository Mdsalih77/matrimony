import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faAt, faPhone, faCalendar, faKey, faArrowLeft, faArrowRight, faPlus, } from "@fortawesome/free-solid-svg-icons";
import photo from "./photo.jpg";
import pho from "./dm.png";

interface Sibling {
    role: "elder" | "younger";
    occupation: string;
    married: "married" | "unmarried";
}

interface Child {
    name: string;
    age: number | "";
    gender: "male" | "female" | "other" | "";
}

interface FormData {
    name: string;
    email: string;
    number: string;
    dob: string;
    age: number | "";
    password: string;
    occupation: string;
    workinglocation: string;
    salary: string;
    education: string;
    fatheroccupation: string;
    motheroccupation: string;
    fathername: string;
    mothername: string;
    place: string;
    district: string;
    address1: string;
    address2: string;
    brothers: Sibling[];
    sisters: Sibling[];
    religion: string;
    interest: string;
    community: string;
    caste: string;
    subcaste: string;
    laknam: string;
    natchathiram: string;
    marriageType: "first" | "second";
    secondMarriageStatus: "divorced" | "widow" | "";
    hasChildren: "yes" | "no" | "";
    children: Child[];
    profilePhoto: File | null;
    astrologyFile: File | null;
}

const Reg = () => {
    const [step, setStep] = useState(1);
    const [form, setForm] = useState<FormData>({
        name: "",
        email: "",
        number: "",
        dob: "",
        age: "",
        password: "",
        occupation: "",
        workinglocation: "",
        salary: "",
        education: "",
        fatheroccupation: "",
        motheroccupation: "",
        fathername: "",
        mothername: "",
        place: "",
        district: "",
        address1: "",
        address2: "",
        brothers: [],
        sisters: [],
        religion: "",
        interest: "",
        community: "",
        caste: "",
        subcaste: "",
        laknam: "",
        natchathiram: "",
        marriageType: "first",
        secondMarriageStatus: "",
        hasChildren: "",
        children: [],
        profilePhoto: null,
        astrologyFile: null,
    });

    const nav = useNavigate();

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleDobChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedDate = e.target.value;
        setForm({ ...form, dob: selectedDate });

        if (selectedDate) {
            const today = new Date();
            const birthDate = new Date(selectedDate);
            let calculatedAge = today.getFullYear() - birthDate.getFullYear();
            const monthDiff = today.getMonth() - birthDate.getMonth();
            const dayDiff = today.getDate() - birthDate.getDate();
            if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) calculatedAge--;
            setForm((prev) => ({ ...prev, age: calculatedAge }));
        } else {
            setForm((prev) => ({ ...prev, age: "" }));
        }
    };

    const addBrother = () =>
        setForm((prev) => ({
            ...prev,
            brothers: [...prev.brothers, { role: "elder", occupation: "", married: "unmarried" }],
        }));

    const addSister = () =>
        setForm((prev) => ({
            ...prev,
            sisters: [...prev.sisters, { role: "elder", occupation: "", married: "unmarried" }],
        }));

    const handleSiblingChange = (
        index: number,
        type: "brother" | "sister",
        field: keyof Sibling,
        value: string
    ) => {
        const arr = type === "brother" ? [...form.brothers] : [...form.sisters];

        if (field === "role") {
            arr[index][field] = value as "elder" | "younger";
        } else if (field === "married") {
            arr[index][field] = value as "married" | "unmarried";
        } else {
            arr[index][field] = value;
        }

        setForm((prev) =>
            type === "brother" ? { ...prev, brothers: arr } : { ...prev, sisters: arr }
        );


    };

    const cleanSiblings = (siblings: Sibling[]) =>
        siblings.filter((s) => s.role && s.married && s.occupation);

    const handleSubmit = async () => {
        try {
            const formData = new FormData();
            Object.entries(form).forEach(([key, value]) => {
                if (key === "brothers" || key === "sisters" || key === "children") {
                    formData.append(key, JSON.stringify(value)); // correct
                } else if (value instanceof File) {
                    formData.append(key, value);
                } else {
                    formData.append(key, String(value));
                }
            });

            const res = await fetch("http://localhost:5000/users", {
                method: "POST",
                body: formData,
            });

            if (!res.ok) throw new Error("Server error");
            const data = await res.json();
            console.log(data);
            nav("/userlogin");
        } catch (err: any) {
            alert("Registration failed: " + err.message);
        }
    };


    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const { name } = e.target;
            setForm({ ...form, [name]: e.target.files[0] });
        }
    };

    const addChild = () => {
        setForm((prev) => ({
            ...prev,
            children: [...prev.children, { name: "", age: "", gender: "" }],
        }));
    };

    const handleChildChange = (index: number, field: keyof Child, value: string | number) => {
        const newChildren = [...form.children];
        newChildren[index][field] = value as never;
        setForm({ ...form, children: newChildren });
    };

    return (
        <>
            <div className="box">
                <h4>
                    <b>DELTA MATRIMONY</b>
                </h4>
                <img src={photo} alt="Delta" />
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
                    <path
                        fill="#ffffff"
                        fillOpacity="1"
                        d="M0,96L48,96C96,96,192,96,288,128C384,160,480,224,576,224C672,224,768,160,864,149.3C960,139,1056,181,1152,213.3C1248,245,1344,267,1392,277.3L1440,288L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                    />
                </svg>
            </div>
            {step === 1 && (
                <div className="form_main">
                    <p className="heading" style={{ textDecoration: "underline" }}>
                        Register
                    </p>
                    <p>Find your soulmate</p>

                    <div className="inputContainer">
                        <FontAwesomeIcon icon={faUser} className="inputIcon" />
                        <input type="text" className="inputField" name="name" placeholder="Name" value={form.name} onChange={handleChange} />
                    </div>
                    <div className="inputContainer">
                        <FontAwesomeIcon icon={faAt} className="inputIcon" />
                        <input type="email" className="inputField" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
                    </div>
                    <div className="inputContainer">
                        <FontAwesomeIcon icon={faPhone} className="inputIcon" />
                        <input type="text" className="inputField" name="number" placeholder="Phone Number" value={form.number} onChange={handleChange} />
                    </div>
                    <div className="inputContainer">
                        <FontAwesomeIcon icon={faCalendar} className="inputIcon" />
                        <input type="date" className="inputField" name="dob" value={form.dob} onChange={handleDobChange} />
                    </div>
                    <div className="inputContainer">
                        <FontAwesomeIcon icon={faUser} className="inputIcon" />
                        <input type="text" className="inputField" name="age" placeholder="Age" value={form.age} readOnly />
                    </div>
                    <div className="inputContainer">
                        <FontAwesomeIcon icon={faKey} className="inputIcon" />
                        <input type="password" className="inputField" name="password" placeholder="Password" value={form.password} onChange={handleChange} minLength={8} />
                    </div>
                    <p>
                        Already have an account?{" "}<br />
                        <span style={{ cursor: "pointer" }} onClick={() => nav("/userlogin")}>
                            Login here
                        </span>
                    </p>
                    <button type="button" onClick={nextStep} id="button">
                        Next
                    </button>
                </div>
            )}
            {step === 2 && (
                <div className="card mx-auto" style={{ maxWidth: "540px" }}>
                    <div className="row g-0 align-items-center text-center">
                        {/* Left Image */}
                        <div className="col-12 col-md-4 position-relative">
                            <img src={pho} className="img-fluid rounded-start w-100" alt="..." />
                        </div>
                        <div
                            className="d-none d-md-block"
                            style={{
                                width: "2px",
                                backgroundColor: "#ccc",
                                height: "80%",
                                position: "absolute",
                                left: "33.3%",
                                top: "50%",
                                transform: "translateY(-50%)",
                            }}
                        ></div>

                        <div className="col-12 col-md-8 d-flex flex-column justify-content-center">
                            <div className="card-body">
                                <h5 className="card-title">Education & Work Details</h5>

                                <div className="inputContainer">
                                    <FontAwesomeIcon icon={faUser} className="inputIcon" />
                                    <input
                                        type="text"
                                        className="inputField"
                                        name="occupation"
                                        placeholder="Occupation"
                                        value={form.occupation}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="inputContainer">
                                    <FontAwesomeIcon icon={faUser} className="inputIcon" />
                                    <input
                                        type="text"
                                        className="inputField"
                                        name="workinglocation"
                                        placeholder="Working Location"
                                        value={form.workinglocation}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="inputContainer">
                                    <FontAwesomeIcon icon={faUser} className="inputIcon" />
                                    <input
                                        type="text"
                                        className="inputField"
                                        name="salary"
                                        placeholder="Salary"
                                        value={form.salary}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="inputContainer">
                                    <FontAwesomeIcon icon={faUser} className="inputIcon" />
                                    <input
                                        type="text"
                                        className="inputField"
                                        name="education"
                                        placeholder="Education"
                                        value={form.education}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div style={{ display: "flex", gap: "5px" }}>
                                    <button type="button" className="buttons" onClick={prevStep}>
                                        <FontAwesomeIcon icon={faArrowLeft} /> Back
                                    </button>
                                    <button type="button" className="buttons" onClick={nextStep}>
                                        Next <FontAwesomeIcon icon={faArrowRight} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            )}
            {step === 3 && (
                <div className="card mx-auto" style={{ maxWidth: "540px" }}>
                    <div className="row g-0 align-items-center text-center">
                        <div className="col-12 col-md-4 position-relative">
                            <img src={pho} className="img-fluid rounded-start w-100" alt="..." />
                        </div>
                        <div
                            className="d-none d-md-block"
                            style={{
                                width: "2px",
                                backgroundColor: "#ccc",
                                height: "80%",
                                position: "absolute",
                                left: "33.3%",
                                top: "50%",
                                transform: "translateY(-50%)",
                            }}
                        ></div>
                        <div className="col-12 col-md-8 d-flex flex-column justify-content-center">
                            <div className="card-body">
                                <h5 className="card-title">Family Details</h5>
                                <div className="inputContainer">
                                    <FontAwesomeIcon icon={faUser} className="inputIcon" />
                                    <input type="text" name="fathername" className="inputField" placeholder="Father Name" value={form.fathername} onChange={handleChange} />
                                </div>
                                <div className="inputContainer">
                                    <FontAwesomeIcon icon={faUser} className="inputIcon" />
                                    <input type="text" name="mothername" className="inputField" placeholder="Mother Name" value={form.mothername} onChange={handleChange} />
                                </div>
                                <div className="inputContainer">
                                    <FontAwesomeIcon icon={faUser} className="inputIcon" />
                                    <input type="text" name="place" className="inputField" placeholder="Place" value={form.place} onChange={handleChange} />
                                </div>
                                <div className="inputContainer">
                                    <FontAwesomeIcon icon={faUser} className="inputIcon" />
                                    <input type="text" name="district" className="inputField" placeholder="District" value={form.district} onChange={handleChange} />
                                </div>
                                <div className="inputContainer">
                                    <textarea name="address1" className="textAreaField" placeholder="Address Line 1" value={form.address1} onChange={handleChange} rows={3} />
                                </div>
                                <div className="inputContainer">
                                    <textarea name="address2" className="textAreaField" placeholder="Address Line 2" value={form.address2} onChange={handleChange} rows={3} />
                                </div>
                                <div style={{ display: "flex", gap: "5px" }}>
                                    <button type="button" className="buttons" onClick={prevStep}>
                                        <FontAwesomeIcon icon={faArrowLeft} /> Back
                                    </button>
                                    <button type="button" className="buttons" onClick={nextStep}>
                                        Next <FontAwesomeIcon icon={faArrowRight} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {step === 4 && (
                <div className="card mx-auto" style={{ maxWidth: "540px" }}>
                    <div className="row g-0 align-items-center text-center">
                        <div className="col-12 col-md-4 position-relative">
                            <img src={pho} className="img-fluid rounded-start w-100" alt="..." />
                        </div>
                        <div
                            className="d-none d-md-block"
                            style={{
                                width: "2px",
                                backgroundColor: "#ccc",
                                height: "80%",
                                position: "absolute",
                                left: "33.3%",
                                top: "50%",
                                transform: "translateY(-50%)",
                            }}
                        ></div>
                        <div className="col-12 col-md-8 d-flex flex-column justify-content-center">
                            <div className="card-body">
                                <h5 className="card-title">Siblings</h5>
                                <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
                                    <button id="button" type="button" onClick={addBrother}>
                                        <FontAwesomeIcon icon={faPlus} />&nbsp;Add Brother
                                    </button>
                                    <button id="button" type="button" onClick={addSister}>
                                        <FontAwesomeIcon icon={faPlus} />&nbsp;Add Sister
                                    </button>
                                </div>
                                {form.brothers.map((brother, idx) => (
                                    <div key={idx} className="siblingCard">
                                        <h6>Brother {idx + 1}</h6>
                                        <div className="inputContainer">
                                            <FontAwesomeIcon icon={faUser} className='inputIcon' />
                                            <input type="text" placeholder="Occupation" className="inputField " value={brother.occupation} onChange={(e) => handleSiblingChange(idx, "brother", "occupation", e.target.value)} />
                                        </div>
                                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                                            <div className="radioGroup">
                                                <label className="radioLabel">
                                                    <input type="radio" name={`brotherRole-${idx}`} value="elder" checked={brother.role === "elder"} onChange={(e) => handleSiblingChange(idx, "brother", "role", e.target.value)} className="radioField" />
                                                    <span>Elder</span>
                                                </label>
                                                <label className="radioLabel">
                                                    <input type="radio" name={`brotherRole-${idx}`} value="younger" checked={brother.role === "younger"} onChange={(e) => handleSiblingChange(idx, "brother", "role", e.target.value)} className="radioField" />
                                                    <span>Younger</span>
                                                </label>
                                            </div>
                                            <div className="radioGroup">
                                                <label className="radioLabel">
                                                    <input type="radio" name={`brotherMarried-${idx}`} value="married" checked={brother.married === "married"} onChange={(e) => handleSiblingChange(idx, "brother", "married", e.target.value)} className="radioField" />
                                                    <span>Married</span>
                                                </label>
                                                <label className="radioLabel">
                                                    <input type="radio" name={`brotherMarried-${idx}`} value="unmarried" checked={brother.married === "unmarried"} onChange={(e) => handleSiblingChange(idx, "brother", "married", e.target.value)} className="radioField" />
                                                    <span>Unmarried</span>
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                {form.sisters.map((sister, idx) => (
                                    <div key={idx} className="siblingCard">
                                        <h6>Sister {idx + 1}</h6>
                                        <div className="inputContainer">
                                            <FontAwesomeIcon icon={faUser} className='inputIcon' />
                                            <input type="text" placeholder="Occupation" className="inputField" value={sister.occupation} onChange={(e) => handleSiblingChange(idx, "sister", "occupation", e.target.value)} />
                                        </div>
                                                                                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                                        <div className="radioGroup">
                                            <label className="radioLabel">
                                                <input type="radio" name={`sisterRole-${idx}`} value="elder" checked={sister.role === "elder"} onChange={(e) => handleSiblingChange(idx, "sister", "role", e.target.value)} className="radioField" />
                                                <span>Elder</span>
                                            </label>
                                            <label className="radioLabel">
                                                <input type="radio" name={`sisterRole-${idx}`} value="younger" checked={sister.role === "younger"} onChange={(e) => handleSiblingChange(idx, "sister", "role", e.target.value)} className="radioField" />
                                                <span>Younger</span>
                                            </label>
                                        </div>
                                        <div className="radioGroup">
                                            <label className="radioLabel">
                                                <input type="radio" name={`sisterMarried-${idx}`} value="married" checked={sister.married === "married"} onChange={(e) => handleSiblingChange(idx, "sister", "married", e.target.value)} className="radioField" />
                                                <span>Married</span>
                                            </label>
                                            <label className="radioLabel">
                                                <input type="radio" name={`sisterMarried-${idx}`} value="unmarried" checked={sister.married === "unmarried"} onChange={(e) => handleSiblingChange(idx, "sister", "married", e.target.value)} className="radioField" />
                                                <span>Unmarried</span>
                                            </label>
                                        </div>
                                    </div>
                                    </div>
                                ))}
                                <div className="inputContainer">
                                    <FontAwesomeIcon icon={faUser} className='inputIcon' />
                                    <input type="text" className="inputField" placeholder="Mother Occupation" name="motheroccupation" value={form.motheroccupation} onChange={handleChange} />
                                </div>
                                <div className="inputContainer">
                                    <FontAwesomeIcon icon={faUser} className='inputIcon' />
                                    <input type="text" className="inputField" placeholder="Father Occupation" name="fatheroccupation" value={form.fatheroccupation} onChange={handleChange} />
                                </div>
                                <div style={{ display: "flex", gap: "5px" }}>
                                    <button type="button" className="buttons" onClick={prevStep}>
                                        <FontAwesomeIcon icon={faArrowLeft} /> Back
                                    </button>
                                    <button type="button" className="buttons" onClick={nextStep}>
                                        Next <FontAwesomeIcon icon={faArrowRight} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {step === 5 && (
                <div className="card mx-auto" style={{ maxWidth: "540px" }}>
                    <div className="row g-0 align-items-center text-center">
                        <div className="col-12 col-md-4 position-relative">
                            <img src={pho} className="img-fluid rounded-start w-100" alt="..." />
                        </div>
                        <div
                            className="d-none d-md-block"
                            style={{
                                width: "2px",
                                backgroundColor: "#ccc",
                                height: "80%",
                                position: "absolute",
                                left: "33.3%",
                                top: "50%",
                                transform: "translateY(-50%)",
                            }}
                        ></div>
                        <div className="col-12 col-md-8 d-flex flex-column justify-content-center">
                            <div className="card-body">
                                <h5 className="card-title">Religion Details</h5>

                                <div className="inputContainer">
                                    <div className="selectContainer">
                                        <select name="religion" value={form.religion} onChange={handleChange} className="selectField">
                                            <option value="">--Select Religion--</option>
                                            <option value="hindu">Hindu</option>
                                            <option value="muslim">Muslim</option>
                                            <option value="christian">Christian</option>
                                        </select>
                                    </div>
                                </div>
                                {form.religion === "hindu" && (
                                    <>
                                        <p>Are you interested in astrology?</p>
                                        <div className="inputContainer">
                                            <div className="radioGroup">
                                                <label className="radioLabel">
                                                    <input type="radio" name="interest" value="yes" checked={form.interest === "yes"} onChange={handleChange} className="radioField" />
                                                    <span>Yes</span>
                                                </label>
                                                <label className="radioLabel">
                                                    <input type="radio" name="interest" value="no" checked={form.interest === "no"} onChange={handleChange} className="radioField" />
                                                    <span>No</span>
                                                </label>
                                            </div>
                                        </div>
                                    </>
                                )}
                                {form.religion === "hindu" && form.interest === "yes" && (
                                    <>
                                        <div className="inputContainer">
                                            <div className="selectContainer">
                                                <select name="laknam" className="selectField" value={form.laknam} onChange={handleChange}>
                                                    <option value="">--Laknam--</option>
                                                    <option value="aries">Aries</option>
                                                    <option value="taurus">Taurus</option>
                                                    <option value="gemini">Gemini</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className="inputContainer">
                                            <div className="selectContainer">
                                                <select name="natchathiram" className="selectField" value={form.natchathiram} onChange={handleChange}>
                                                    <option value="">--Natchathiram--</option>
                                                    <option value="ashwini">Ashwini</option>
                                                    <option value="bharani">Bharani</option>
                                                    <option value="krittika">Krittika</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className="inputContainer">
                                            <div className="fileContainer">
                                                <input type="file" className="fileInput" id="horoscopeUpload" name="astrologyFile" onChange={handleFileChange}
                                                />
                                                <label htmlFor="horoscopeUpload" className="fileLabel">
                                                    Choose File
                                                </label>
                                                <span className="fileName" id="fileName">
                                                    {form.astrologyFile ? form.astrologyFile.name : "No file chosen"}
                                                </span>
                                            </div>
                                        </div>
                                    </>
                                )}

                                <div className="inputContainer">
                                    <div className="selectContainer">
                                        <select name="community" value={form.community} onChange={handleChange} className="selectField"
                                        >
                                            <option value="">--Community--</option>
                                            <option value="mbc">MBC</option>
                                            <option value="bc">BC</option>
                                            <option value="sc">SC</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="inputContainer">
                                    <input type="text" placeholder="Caste" className="inputField" name="caste" value={form.caste} onChange={handleChange}
                                    />
                                </div>

                                <div className="inputContainer">
                                    <input type="text" placeholder="Subcaste" className="inputField" name="subcaste" value={form.subcaste} onChange={handleChange}
                                    />
                                </div>

                                <div style={{ display: "flex", gap: "5px" }}>
                                    <button type="button" className="buttons" onClick={prevStep}>
                                        <FontAwesomeIcon icon={faArrowLeft} /> Back
                                    </button>
                                    <button type="button" className="buttons" onClick={nextStep}>
                                        Next <FontAwesomeIcon icon={faArrowRight} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {step === 6 && (
                <div className="card mx-auto" style={{ maxWidth: "540px" }}>
                    <div className="row g-0 align-items-center text-center">
                        <div className="col-12 col-md-4 position-relative">
                            <img src={pho} className="img-fluid rounded-start w-100" alt="..." />
                        </div>
                        <div
                            className="d-none d-md-block"
                            style={{
                                width: "2px",
                                backgroundColor: "#ccc",
                                height: "80%",
                                position: "absolute",
                                left: "33.3%",
                                top: "50%",
                                transform: "translateY(-50%)",
                            }}
                        ></div>
                        <div className="col-12 col-md-8 d-flex flex-column justify-content-center">
                            <div className="card-body">
                                <h5 className="card-title">Marriage Type</h5>
                                <div className="inputContainer">
                                    <div className="radioGroup">
                                        <label className="radioLabel">
                                            <input type="radio" name="marriageType" value="first" checked={form.marriageType === "first"} onChange={handleChange} className="radioField"
                                            />
                                            <span>First Marriage</span>
                                        </label>
                                        <label className="radioLabel">
                                            <input type="radio" name="marriageType" value="second" checked={form.marriageType === "second"} onChange={handleChange} className="radioField"
                                            />
                                            <span>Second Marriage</span>
                                        </label>
                                    </div>
                                </div>

                                {form.marriageType === "second" && (
                                    <>
                                        <div className="inputContainer">
                                            <div className="radioGroup">
                                                <label className="radioLabel">
                                                    <input type="radio" name="secondMarriageStatus" value="divorced" checked={form.secondMarriageStatus === "divorced"} onChange={handleChange} className="radioField"
                                                    />
                                                    <span>Divorced</span>
                                                </label>
                                                <label className="radioLabel">
                                                    <input type="radio" name="secondMarriageStatus" value="widow" checked={form.secondMarriageStatus === "widow"} onChange={handleChange} className="radioField"
                                                    />
                                                    <span>Widow</span>
                                                </label>
                                            </div>
                                        </div>
                                        <div className="inputContainer">
                                            <div className="radioGroup">
                                                <label className="radioLabel">
                                                    <input type="radio" name="hasChildren" value="yes" checked={form.hasChildren === "yes"} onChange={handleChange} className="radioField"
                                                    />
                                                    <span>With child</span>
                                                </label>
                                                <label className="radioLabel">
                                                    <input type="radio" name="hasChildren" value="no" checked={form.hasChildren === "no"} onChange={handleChange} className="radioField"
                                                    />
                                                    <span>Without child</span>
                                                </label>
                                            </div>
                                        </div>
                                        {form.hasChildren === "yes" &&
                                            form.children.map((child, index) => (
                                                <div key={index}
                                                >
                                                    <input type="text" className="inputField" placeholder="Child Name" value={child.name} onChange={(e) => handleChildChange(index, "name", e.target.value)}
                                                    />
                                                    <input type="number" className="inputField" placeholder="Child Age" value={child.age} onChange={(e) => handleChildChange(index, "age", e.target.value ? e.target.valueAsNumber : "")}
                                                    />
                                                    <select className="inputField" value={child.gender} onChange={(e) => handleChildChange(index, "gender", e.target.value)}
                                                    >
                                                        <option value="">Select Gender</option>
                                                        <option value="male">Male</option>
                                                        <option value="female">Female</option>
                                                        <option value="other">Other</option>
                                                    </select>
                                                    <button type="button" className="buttons" onClick={() => setForm({ ...form, children: form.children.filter((_, i) => i !== index), })} >
                                                        Remove
                                                    </button>
                                                </div>
                                            ))}
                                        {form.hasChildren === "yes" && (
                                            <button type="button" className="buttons" onClick={addChild}>
                                                <FontAwesomeIcon icon={faPlus} /> Add Child
                                            </button>
                                        )}
                                    </>
                                )}

                                <p style={{ marginTop: "15px" }}>Add your image</p>
                                <div className="inputContainer">
                                    <div className="fileContainer">
                                        <input
                                            type="file"
                                            className="fileInput"
                                            id="photoUpload"
                                            name="profilePhoto"
                                            onChange={handleFileChange}
                                        />
                                        <label htmlFor="photoUpload" className="fileLabel">
                                            Choose File
                                        </label>
                                        <span className="fileName">
                                            {form.profilePhoto ? form.profilePhoto.name : "No file chosen"}
                                        </span>
                                    </div>
                                </div>

                                {/* <div className="inputContainer">
                                        <div className="checkboxGroup">
                                            <label className="checkboxLabel">
                                                <input type="checkbox" className="checkboxField" />
                                                <span>Show your image in profile</span>
                                            </label>
                                        </div>
                                    </div> */}

                                <div style={{ display: "flex", gap: "5px", marginTop: "15px" }}>
                                    <button type="button" className="buttons" onClick={prevStep}>
                                        <FontAwesomeIcon icon={faArrowLeft} /> Back
                                    </button>
                                    <button type="button" className="buttons" onClick={handleSubmit}>
                                        Submit <FontAwesomeIcon icon={faArrowRight} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};
export default Reg;