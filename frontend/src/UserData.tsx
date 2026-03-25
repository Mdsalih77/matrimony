import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faEye, faPenNib, faTrash } from "@fortawesome/free-solid-svg-icons";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import Admin from "./Admin";
import axios from "axios"

interface Sibling {
  role: string;
  occupation?: string;
  married: string;
}

interface Child {
  name: string;
  age: number;
  gender: string;
}

interface User {
  _id: string;
  name: string;
  email: string;
  number: string;
  dob: string;
  age: number;
  gender?: string;
  occupation?: string;
  workinglocation?: string;
  salary?: string;
  education?: string;
  fathername?: string;
  mothername?: string;
  fatheroccupation?: string;
  motheroccupation?: string;
  place?: string;
  district?: string;
  address1?: string;
  address2?: string;
  brothers?: Sibling[];
  sisters?: Sibling[];
  religion?: string;
  caste?: string;
  subcaste?: string;
  community?: string;
  interest?: string;
  laknam?: string;
  natchathiram?: string;
  astrologyFile?: string;
  marriageType?: string;
  secondMarriageStatus?: string;
  hasChildren?: string;
  children?: Child[];
  profilePhoto?: string;
  showProfilePhoto?: boolean;
  approved: boolean;
  status: string;
}


const UserData = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [modal, setModal] = useState(false);
  const [viewUser, setViewUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [collapsed, setCollapsed] = useState(false);

  const handleViewClick = (user: User) => {
    setViewUser(user);
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:5000/users");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`http://localhost:5000/users/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setUsers(users.filter((user) => user._id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditClick = (user: User) => {
    setSelectedUser(user);
    setModal(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    if (!selectedUser) return;
    const { name, value } = e.target;
    setSelectedUser({ ...selectedUser, [name]: value });
  };

  const handleUpdate = async () => {
    if (!selectedUser) return;

    try {
      const res = await fetch(
        `http://localhost:5000/users/${selectedUser._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(selectedUser),
        }
      );

      if (res.ok) {
        setUsers(
          users.map((u) => (u._id === selectedUser._id ? selectedUser : u))
        );
        setModal(false);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );


  const handleApprove = async (id: string, currentStatus: boolean) => {
    try {
      const newStatus = !currentStatus;
      const res = await axios.put(`http://localhost:5000/users/${id}`, { approved: newStatus });
      setUsers(users.map(u => (u._id === id ? res.data : u)));
    } catch (err: any) {
      console.error("Error updating approval:", err.response?.data || err.message);
    }
  };

  const handleToggleStatus = async (id: string, currentStatus: string) => {
    try {
      const newStatus = currentStatus === "active" ? "inactive" : "active";

      const res = await axios.put(`http://localhost:5000/users/${id}`, { status: newStatus });

      setUsers(users.map(u =>
        u._id === id ? { ...u, status: res.data.status || newStatus } : u
      ));
    } catch (err: any) {
      console.error("Error toggling user status:", err.response?.data || err.message);
    }
  };
  return (
    <>

      <div className={`main-container ${collapsed ? "collapsed" : ""}`}>
        <Admin collapsed={collapsed} setCollapsed={setCollapsed} />
        <div className="container mt-3">
          <h1 className="fw-bold ps-3 mb-3" style={{ fontSize: "2rem", borderLeft: "4px solid #A268FF", color: "#A268FF" }}>  User Data</h1>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
            <input
              className="form-control w-50"
              type="text"
              placeholder="Search by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="container mt-4">

            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col">Name</th>
                    <th scope="col">Email</th>
                    <th scope="col">Phone</th>
                    <th scope="col">Age</th>
                    <th scope="col">Attachment</th>
                    <th scope="col">Status</th>
                    <th scope="col">Approval</th>
                    <th scope="col">Occupation</th>

                    <th scope="col">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user._id}>
                      <td scope="row">{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.number}</td>
                      <td>{user.age}</td>
<td>
  {user.astrologyFile ? (
    <a
      href={`http://localhost:5000/${user.astrologyFile}`}
      download
      className="btn btn-warning d-flex align-items-center gap-2"
      target="_blank"
      rel="noopener noreferrer"
    >
      <FontAwesomeIcon icon={faPenNib} />
      Download
    </a>
  ) : (
    <span className="text-muted">No File</span>
  )}
</td>
                      <td>
                        <label className="switch" >
                          <input
                            type="checkbox"
                            checked={user.status === "active"}
                            onChange={() => handleToggleStatus(user._id, user.status)}

                          />
                          <span className="slider" ></span>
                        </label>
                      </td>
                      <td>
                        <label className="switch">
                          <input
                            type="checkbox"
                            checked={user.approved}
                            onChange={() => handleApprove(user._id, user.approved)}
                          />
                          <span className="slider"></span>
                        </label>
                      </td>
                      <td>{user.occupation}</td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-sm btn-primary me-2"
                          data-bs-toggle="modal"
                          data-bs-target="#viewModal"
                          onClick={() => handleViewClick(user)}
                        >
                          <FontAwesomeIcon icon={faEye} />
                        </button>

                        <button
                          className="btn btn-sm btn-primary me-2"
                          onClick={() => handleEditClick(user)}
                        >
                          <FontAwesomeIcon icon={faEdit} />
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(user._id)}
                        >
                          <FontAwesomeIcon icon={faTrash} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredUsers.length === 0 && (
                    <tr>
                      <td colSpan={6} className="text-center text-muted">
                        No users found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {selectedUser && (
          <div
            className={`modal fade ${modal ? "show d-block" : ""}`}
            tabIndex={-1}
            role="dialog"
            aria-labelledby="editUserModal"
            aria-hidden={!modal}
          >
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Edit User</h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setModal(false)}
                  ></button>
                </div>
                <div className="modal-body">
                  {/* Name */}
                  <div className="mb-2">
                    <label>Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      value={selectedUser.name || ""}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Email */}
                  <div className="mb-2">
                    <label>Email</label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={selectedUser.email || ""}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Phone */}
                  <div className="mb-2">
                    <label>Phone</label>
                    <input
                      type="text"
                      className="form-control"
                      name="number"
                      value={selectedUser.number || ""}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Age */}
                  <div className="mb-2">
                    <label>Age</label>
                    <input
                      type="number"
                      className="form-control"
                      name="age"
                      value={selectedUser.age || ""}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Gender */}
                  <div className="mb-2">
                    <label>Gender</label>
                    <select
                      className="form-control"
                      name="gender"
                      value={selectedUser.gender || ""}
                      onChange={handleChange}
                    >
                      <option value="">Select</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  {/* Occupation */}
                  <div className="mb-2">
                    <label>Occupation</label>
                    <input
                      type="text"
                      className="form-control"
                      name="occupation"
                      value={selectedUser.occupation || ""}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Working Location */}
                  <div className="mb-2">
                    <label>Working Location</label>
                    <input
                      type="text"
                      className="form-control"
                      name="workinglocation"
                      value={selectedUser.workinglocation || ""}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Salary */}
                  <div className="mb-2">
                    <label>Salary</label>
                    <input
                      type="text"
                      className="form-control"
                      name="salary"
                      value={selectedUser.salary || ""}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Education */}
                  <div className="mb-2">
                    <label>Education</label>
                    <input
                      type="text"
                      className="form-control"
                      name="education"
                      value={selectedUser.education || ""}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Father Name */}
                  <div className="mb-2">
                    <label>Father Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="fathername"
                      value={selectedUser.fathername || ""}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Father Occupation */}
                  <div className="mb-2">
                    <label>Father Occupation</label>
                    <input
                      type="text"
                      className="form-control"
                      name="fatheroccupation"
                      value={selectedUser.fatheroccupation || ""}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Mother Name */}
                  <div className="mb-2">
                    <label>Mother Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="mothername"
                      value={selectedUser.mothername || ""}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Mother Occupation */}
                  <div className="mb-2">
                    <label>Mother Occupation</label>
                    <input
                      type="text"
                      className="form-control"
                      name="motheroccupation"
                      value={selectedUser.motheroccupation || ""}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Address */}
                  <div className="mb-2">
                    <label>Address Line 1</label>
                    <input
                      type="text"
                      className="form-control"
                      name="address1"
                      value={selectedUser.address1 || ""}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-2">
                    <label>Address Line 2</label>
                    <input
                      type="text"
                      className="form-control"
                      name="address2"
                      value={selectedUser.address2 || ""}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-2">
                    <label>District</label>
                    <input
                      type="text"
                      className="form-control"
                      name="district"
                      value={selectedUser.district || ""}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-2">
                    <label>Place</label>
                    <input
                      type="text"
                      className="form-control"
                      name="place"
                      value={selectedUser.place || ""}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Religion */}
                  <div className="mb-2">
                    <label>Religion</label>
                    <input
                      type="text"
                      className="form-control"
                      name="religion"
                      value={selectedUser.religion || ""}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Community */}
                  <div className="mb-2">
                    <label>Community</label>
                    <input
                      type="text"
                      className="form-control"
                      name="community"
                      value={selectedUser.community || ""}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Caste */}
                  <div className="mb-2">
                    <label>Caste</label>
                    <input
                      type="text"
                      className="form-control"
                      name="caste"
                      value={selectedUser.caste || ""}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Subcaste */}
                  <div className="mb-2">
                    <label>Subcaste</label>
                    <input
                      type="text"
                      className="form-control"
                      name="subcaste"
                      value={selectedUser.subcaste || ""}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Marriage Type */}
                  <div className="mb-2">
                    <label>Marriage Type</label>
                    <input
                      type="text"
                      className="form-control"
                      name="marriageType"
                      value={selectedUser.marriageType || ""}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Second Marriage Status */}
                  <div className="mb-2">
                    <label>Second Marriage Status</label>
                    <input
                      type="text"
                      className="form-control"
                      name="secondMarriageStatus"
                      value={selectedUser.secondMarriageStatus || ""}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Approved */}
                  <div className="mb-2">
                    <label>Approved</label>
                    <select
                      className="form-control"
                      name="approved"
                      value={selectedUser.approved ? "true" : "false"}
                      onChange={handleChange}
                    >
                      <option value="true">Yes</option>
                      <option value="false">No</option>
                    </select>
                  </div>

                  {/* Status */}
                  <div className="mb-2">
                    <label>Status</label>
                    <select
                      className="form-control"
                      name="status"
                      value={selectedUser.status || ""}
                      onChange={handleChange}
                    >
                      <option value="">Select</option>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>

                  {/* Profile Photo Upload */}
                  <div className="mb-2">
                    {/* <label>Profile Photo</label>
    <input
      type="file"
      className="form-control"
      name="profilePhoto"
    /> */}
                    {selectedUser.profilePhoto && (
                      <img
                        src={`http://localhost:5000/${selectedUser.profilePhoto}`}
                        alt="profile"
                        width="100"
                        className="mt-2"
                      />
                    )}
                  </div>
                </div>

                <div className="modal-footer">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setModal(false)}
                  >
                    Close
                  </button>
                  <button className="btn btn-primary" onClick={handleUpdate}>
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div
          className="modal fade"
          id="viewModal"
          tabIndex={-1}
          aria-labelledby="viewModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h1 className="modal-title fs-5" id="viewModalLabel">
                  User Details
                </h1>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body">
                {viewUser && (
                  <div className="row">
                    <div className="col-6 mb-2">
                      <label className="form-label"><b>Name:</b></label>
                      <input type="text" className="form-control" value={viewUser.name || ""} readOnly />
                    </div>

                    <div className="col-6 mb-2">
                      <label className="form-label"><b>Email:</b></label>
                      <input type="text" className="form-control" value={viewUser.email || ""} readOnly />
                    </div>

                    <div className="col-6 mb-2">
                      <label className="form-label"><b>Phone:</b></label>
                      <input type="text" className="form-control" value={viewUser.number || ""} readOnly />
                    </div>

                    <div className="col-6 mb-2">
                      <label className="form-label"><b>Age:</b></label>
                      <input type="text" className="form-control" value={viewUser.age || ""} readOnly />
                    </div>

                    <div className="col-6 mb-2">
                      <label className="form-label"><b>Gender:</b></label>
                      <input type="text" className="form-control" value={viewUser.gender || ""} readOnly />
                    </div>

                    <div className="col-6 mb-2">
                      <label className="form-label"><b>Occupation:</b></label>
                      <input type="text" className="form-control" value={viewUser.occupation || ""} readOnly />
                    </div>

                    <div className="col-6 mb-2">
                      <label className="form-label"><b>Working Location:</b></label>
                      <input type="text" className="form-control" value={viewUser.workinglocation || ""} readOnly />
                    </div>

                    <div className="col-6 mb-2">
                      <label className="form-label"><b>Salary:</b></label>
                      <input type="text" className="form-control" value={viewUser.salary || ""} readOnly />
                    </div>

                    <div className="col-6 mb-2">
                      <label className="form-label"><b>Education:</b></label>
                      <input type="text" className="form-control" value={viewUser.education || ""} readOnly />
                    </div>

                    <div className="col-6 mb-2">
                      <label className="form-label"><b>Father Name:</b></label>
                      <input type="text" className="form-control" value={viewUser.fathername || ""} readOnly />
                    </div>

                    <div className="col-6 mb-2">
                      <label className="form-label"><b>Father Occupation:</b></label>
                      <input type="text" className="form-control" value={viewUser.fatheroccupation || ""} readOnly />
                    </div>

                    <div className="col-6 mb-2">
                      <label className="form-label"><b>Mother Name:</b></label>
                      <input type="text" className="form-control" value={viewUser.mothername || ""} readOnly />
                    </div>

                    <div className="col-6 mb-2">
                      <label className="form-label"><b>Mother Occupation:</b></label>
                      <input type="text" className="form-control" value={viewUser.motheroccupation || ""} readOnly />
                    </div>

                    <div className="col-12 mb-2">
                      <label className="form-label"><b>Address:</b></label>
                      <input
                        type="text"
                        className="form-control"
                        value={`${viewUser.address1 || ""}, ${viewUser.address2 || ""}, ${viewUser.district || ""}, ${viewUser.place || ""}`}
                        readOnly
                      />
                    </div>

                    <div className="col-6 mb-2">
                      <label className="form-label"><b>Religion:</b></label>
                      <input type="text" className="form-control" value={viewUser.religion || ""} readOnly />
                    </div>

                    <div className="col-6 mb-2">
                      <label className="form-label"><b>Community:</b></label>
                      <input type="text" className="form-control" value={viewUser.community || ""} readOnly />
                    </div>

                    <div className="col-6 mb-2">
                      <label className="form-label"><b>Caste:</b></label>
                      <input type="text" className="form-control" value={viewUser.caste || ""} readOnly />
                    </div>

                    <div className="col-6 mb-2">
                      <label className="form-label"><b>Subcaste:</b></label>
                      <input type="text" className="form-control" value={viewUser.subcaste || ""} readOnly />
                    </div>

                    <div className="col-6 mb-2">
                      <label className="form-label"><b>Marriage Type:</b></label>
                      <input type="text" className="form-control" value={viewUser.marriageType || ""} readOnly />
                    </div>

                    <div className="col-6 mb-2">
                      <label className="form-label"><b>Second Marriage Status:</b></label>
                      <input type="text" className="form-control" value={viewUser.secondMarriageStatus || ""} readOnly />
                    </div>

                    <div className="col-6 mb-2">
                      <label className="form-label"><b>Approved:</b></label>
                      <input type="text" className="form-control" value={viewUser.approved ? "Yes" : "No"} readOnly />
                    </div>

                    <div className="col-6 mb-2">
                      <label className="form-label"><b>Status:</b></label>
                      <input type="text" className="form-control" value={viewUser.status || ""} readOnly />
                    </div>

                    <div className="col-12 mb-2">
                      <label className="form-label"><b>Brothers:</b></label>
                      <textarea className="form-control" value={viewUser.brothers?.map(b => `${b.role} - ${b.occupation} - ${b.married}`).join("\n") || "None"} readOnly />
                    </div>

                    <div className="col-12 mb-2">
                      <label className="form-label"><b>Sisters:</b></label>
                      <textarea className="form-control" value={viewUser.sisters?.map(s => `${s.role} - ${s.occupation} - ${s.married}`).join("\n") || "None"} readOnly />
                    </div>

                    <div className="col-12 mb-2">
                      <label className="form-label"><b>Children:</b></label>
                      <textarea className="form-control" value={viewUser.children?.map(c => `${c.name} - ${c.age} - ${c.gender}`).join("\n") || "None"} readOnly />
                    </div>

                    {viewUser.profilePhoto && (
                      <div className="col-12 mb-2">
                        <label className="form-label"><b>Profile Photo:</b></label><br />
                        <img src={`http://localhost:5000/${viewUser.profilePhoto}`} alt="profile" width="100" />
                      </div>
                    )}
                  </div>
                )}
              </div>


              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserData;
