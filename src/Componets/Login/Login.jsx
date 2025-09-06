export default function Login() {
  return (
    <>
      <section className="bg-white min-h-screen flex flex-col">
        

        {/* Login Form */}
        <div className="flex justify-center items-center flex-grow py-12">
          <div className="border rounded-md p-8 w-full max-w-md shadow-sm">
            <h2 className="bg-clip-text text-transparent pb-3 bg-gradient-to-r from-orange-500 to-orange-0 text-4xl font-black">Login</h2>

            <form action="#">
              <div className="mb-4">
                <label className="block  font-medium mb-1">Username or Email</label>
                <input
                  type="text"
                  className="w-full border-b border-gray-300 outline-none py-2"
                  placeholder="Enter your email"
                />
              </div>

              <div className="mb-4">
                <label className="block font-medium mb-1">Password</label>
                <input
                  type="password"
                  className="w-full border-b border-gray-300 outline-none py-2"
                  placeholder="Enter password"
                />
              </div>

              <div className="flex justify-between items-center text-sm mb-6">
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  Remember Me
                </label>
                <a href="#" className="text-orange-500 hover:underline">Forgot Password</a>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-orange-300 text-white py-2 rounded-md hover:bg-orange-600"
              >
                Login
              </button>

              <p className="text-sm text-center mt-4">
                Don’t have an account?
                <a href="#" className="text-orange-500 hover:underline"> Create an account</a>
              </p>
            </form>

            {/* Divider */}
            <div className="flex items-center my-6">
              <div className="flex-grow h-px bg-gray-300"></div>
              <span className="px-4 text-sm text-gray-500">Or</span>
              <div className="flex-grow h-px bg-gray-300"></div>
            </div>

            {/* Social Buttons */}
            <button
              className="w-full flex items-center justify-center gap-2 border py-2 rounded-full mb-3 hover:bg-gray-50"
            >
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGFKGkE0n-MIDhhhVId5GpfwSz5wcPvTJ_Zw&s"
                alt="Facebook"
                className="h-5"
              />
              Continue with Facebook
            </button>

            <button
              className="w-full flex items-center justify-center gap-2 border py-2 rounded-full hover:bg-gray-50"
            >
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQG5FqrS9OkN5XrA5_GXcN7OV-SoLIl0KPwoQ&s"
                alt="Google"
                className="h-5"
              />
              Continue with Google
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
