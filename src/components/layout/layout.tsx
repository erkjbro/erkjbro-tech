import { FC } from "react";
import { Outlet, useNavigation } from "react-router-dom";

import Header from "./header/header";
import Footer from "./footer/footer";
import { LayoutBody, StyledLayout } from "./layout.styled";
import { Spinner } from "@/components/ui";
import { LINK_DATA } from "./links.data";

export const Layout: FC = () => {
  const navigation = useNavigation();

  return (
    <StyledLayout>
      <Header />
      <LayoutBody>
        {navigation.state === "idle" ? <Outlet /> : <Spinner />}
      </LayoutBody>
      <Footer links={LINK_DATA} />
    </StyledLayout>
  );
};

export default Layout;
