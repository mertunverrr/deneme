import { Link } from "react-router-dom";
import { Input, Badge } from "antd";
import {
  SearchOutlined,
  HomeOutlined,
  ShoppingCartOutlined,
  CopyOutlined,
  UserOutlined,
  BarChartOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import ThemeToggle from "../ThemeToggle";

export default function Header() {
  return (
    <div className="border-b mb-6 border-gray-200 dark:border-gray-800">
      <header className="py-4 px-6 flex justify-between gap-8 items-center">
        <div className="w-auto">
          <Link to="/">
            <h2 className="text-2xl font-bold md:text-4xl text-gray-900 dark:text-gray-100">
              LOGO
            </h2>
          </Link>
        </div>

        <div className="flex-1 flex justify-center">
          <Input
            size="large"
            placeholder="Ürün Ara..."
            prefix={<SearchOutlined />}
            className="rounded-full max-w-[800px]
                       bg-white dark:bg-gray-900
                       border border-gray-300 dark:border-gray-700
                       text-gray-900 dark:text-gray-100
                       placeholder-gray-400"
          />
        </div>

        {/* Alt gezinme barı (mobil), dark bg eklendi */}
        <div
          className="flex justify-between gap-7 items-center md:static fixed bottom-0 md:w-auto w-screen
                        md:bg-transparent bg-white dark:bg-gray-900
                        left-0 md:px-0 px-6 py-2 border-t md:border-0 border-gray-200 dark:border-gray-800"
        >
          <Link
            to="/home"
            className="flex flex-col items-center justify-center text-gray-700 dark:text-gray-300
                       hover:text-blue-500 dark:hover:text-blue-300 transition-all"
          >
            <HomeOutlined className="md:text-2xl text-xl" />
            <span className="text-xs">Ana Sayfa</span>
          </Link>

          <Badge count={5} offset={[0, 4]} className="hidden md:flex">
            <Link
              to="/cart"
              className="flex-col items-center justify-center transition-all flex
                         text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-300"
            >
              <ShoppingCartOutlined className="md:text-2xl text-xl" />
              <span className="text-xs">Sepet</span>
            </Link>
          </Badge>

          <Link
            to="/bills"
            className="flex flex-col items-center justify-center text-gray-700 dark:text-gray-300
                       hover:text-blue-500 dark:hover:text-blue-300 transition-all"
          >
            <CopyOutlined className="md:text-2xl text-xl" />
            <span className="text-xs">Faturalar</span>
          </Link>

          <Link
            to=""
            className="flex flex-col items-center justify-center text-gray-700 dark:text-gray-300
                       hover:text-blue-500 dark:hover:text-blue-300 transition-all"
          >
            <UserOutlined className="md:text-2xl text-xl" />
            <span className="text-xs">Müşteriler</span>
          </Link>

          <Link
            to=""
            className="flex flex-col items-center justify-center text-gray-700 dark:text-gray-300
                       hover:text-blue-500 dark:hover:text-blue-300 transition-all"
          >
            <BarChartOutlined className="md:text-2xl text-xl" />
            <span className="text-xs">İstatistikler</span>
          </Link>

          <Link
            to=""
            className="flex flex-col items-center justify-center text-gray-700 dark:text-gray-300
                       hover:text-blue-500 dark:hover:text-blue-300 transition-all"
          >
            <LogoutOutlined className="md:text-2xl text-xl" />
            <span className="text-xs">Çıkış</span>
          </Link>
        </div>

        {/* Sepet rozeti - sadece mobil görünür */}
        <Badge count={5} offset={[0, 4]} className="md:hidden flex">
          <Link
            to="/cart"
            className="flex flex-col items-center justify-center text-gray-700 dark:text-gray-300
                       hover:text-blue-500 dark:hover:text-blue-300 transition-all"
          >
            <ShoppingCartOutlined className="md:text-2xl text-xl" />
            <span className="text-xs">Sepet</span>
          </Link>
        </Badge>

        {/* Tema düğmesi: sağdaki boş alana */}
        <ThemeToggle />
      </header>
    </div>
  );
}
