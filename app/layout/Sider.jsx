import Link from "next/link";
import styles from "./Sider.module.css";

const Sider = () => {
  return (
    <aside className={styles.sider}>
      <ul className={styles.menu}>
        <li>
          <Link href="/home">Home</Link>
        </li>

        <li>
          <Link href="/product">Sản phẩm</Link>
        </li>
      </ul>
    </aside>
  );
};

export default Sider;
