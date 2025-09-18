const UserTypeDropdown = ({ userType, setUserType }) => {
  return (
    <div className="dropdown w-100 mb-3">
      <button
        className="btn btn-secondary dropdown-toggle w-100"
        type="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        {userType}
      </button>
      <ul className="dropdown-menu w-100">
        <li>
          <button
            className="dropdown-item"
            type="button"
            onClick={() => setUserType('Admin')}
          >
            Admin
          </button>
        </li>
        <li>
          <button
            className="dropdown-item"
            type="button"
            onClick={() => setUserType('User')}
          >
            User
          </button>
        </li>
      </ul>
    </div>
  );
};

export default UserTypeDropdown;
