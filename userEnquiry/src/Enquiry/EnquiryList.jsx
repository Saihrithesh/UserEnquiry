import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

function EnquiryList({ data, getAllEnquiry, Swal, setFormData }) {
  let deleteRow = (delid) => {
    Swal.fire({
      title: "Do you want to save the changes?",
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Save",
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        axios
          .delete(`http://localhost:8020/api/website/enquiry/delete/${delid}`)
          .then((res) => {
            toast.success("Enquiry Deleted Successfully", res);
            getAllEnquiry();
          });
        Swal.fire("Saved!", "", "success");
      } else if (result.isDenied) {
        Swal.fire("Changes are not saved", "", "info");
      }
    });
  };

  let editRow = (editid) => {
    axios
      .get(`http://localhost:8020/api/website/enquiry/single/${editid}`)
      .then((res) => {
        let data = res.data;
        setFormData(data.enquiry);
      });
  };
  return (
    <div>
      <div className="bg-gray-400 p-4 h-[100%]">
        <h2 className="text-[20px] font-bold mb-4">Enquiry List</h2>

        <div className="relative overflow-x-auto">
          <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-white uppercase bg-gray-400 dark:bg-gray-700 dark:text-white">
              <tr>
                <th scope="col" className="px-6 py-3">
                  Sr No.
                </th>
                <th scope="col" className="px-6 py-3">
                  Name
                </th>
                <th scope="col" className="px-6 py-3">
                  Email
                </th>
                <th scope="col" className="px-6 py-3">
                  Phone
                </th>
                <th scope="col" className="px-6 py-3">
                  Message
                </th>
                <th scope="col" className="px-6 py-3">
                  <span>Delete</span>
                </th>
                <th scope="col" className="px-6 py-3">
                  <span>Edit</span>
                </th>
              </tr>
            </thead>

            <tbody className="bg-white p-4">
              {data.length >= 1 ? (
                data.map((item, index) => {
                  return (
                    <tr
                      key={index}
                      className="bg-white text-white text-bold dark:border-gray-700 dark:bg-gray-400"
                    >
                      <td>{index + 1}</td>
                      <td>{item.name}</td>
                      <td>{item.email}</td>
                      <td>{item.phone}</td>
                      <td>{item.message}</td>
                      <td>
                        <button
                          onClick={() => deleteRow(item._id)}
                          className="bg-red-500 text-white px-4 py-2 rounded-md"
                        >
                          Delete
                        </button>
                      </td>
                      <td>
                        <button
                          onClick={() => editRow(item._id)}
                          className="bg-blue-500 text-white px-4 py-2 rounded-md"
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr className="bg-white dark:border-gray-700 dark:bg-dark-800">
                  <td colSpan={7} className="text-center">
                    No Data Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default EnquiryList;
