import { SafeAreaView, View } from "react-native";
import { useTheme } from "@/theme";

import type { PropsWithChildren } from "react";
import Header from "@/components/molecules/Header/Header";

function BuisnessProcessLayout({ children }: PropsWithChildren) {
    const { layout, common } = useTheme();

    return (
        <SafeAreaView
            style={[
                layout.flex_1,
                common.backgroundWhite,
                common.borderNone,
            ]}
        >
            <Header/>
            <View style={[layout.itemsCenter, layout.fullHeight]}>
                {children}
            </View>
        </SafeAreaView>
    );
}
export default BuisnessProcessLayout;
