export default function Navbar() {
  return (
    <div className="bg-white shadow p-4 flex justify-between items-center sticky top-0 z-40">
      <h1 className="text-xl font-bold">CMS Admin</h1>
      <button
        onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/";
        }}
        className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
      >
        Logout
      </button>
    </div>
  );
}
