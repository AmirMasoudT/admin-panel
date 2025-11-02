import Link from "next/link";
import React from "react";

const LoginNavbar = () => {
  return (
    <div className="w-full flex items-center font-semibold gap-4 text-gray-600 text-sm">
      <Link className="hover:text-primary-100" href={"/"}>
        صفحه اصلی
      </Link>
      <Link className="hover:text-primary-100" href={"/"}>
        درباره ما
      </Link>
      <Link className="hover:text-primary-100" href={"/"}>
        تماس با ما
      </Link>
      <Link className="hover:text-primary-100" href={"/"}>
        فرصت های شغلی
      </Link>
    </div>
  );
};

export default LoginNavbar;
