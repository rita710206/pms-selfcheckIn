/**
 * plugins/vuetify.js
 *
 * Framework documentation: https://vuetifyjs.com
 */

// Styles
import "@mdi/font/css/materialdesignicons.css";
// import "material-design-icons-iconfont/dist/material-design-icons.css"; // 套件未安裝
import "vuetify/styles";

// Composables
import { createVuetify } from "vuetify";
import { aliases, mdi } from "vuetify/iconsets/mdi";
import { h } from "vue";

// Custom Material Icons set
const materialIcons = {
  component: (props) => {
    return h(
      "i",
      {
        class: "material-icons",
        style: props.style,
      },
      props.icon
    );
  },
};

// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  icons: {
    defaultSet: "mdi",
    aliases: {
      ...aliases,
    },
    sets: {
      mdi,
      mi: materialIcons,
    },
  },
  theme: {
    defaultTheme: "system",
  },
});
