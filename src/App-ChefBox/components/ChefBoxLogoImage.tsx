import React from "react";
import { Image, ImageProps } from 'expo-image';


// Componente para exibir o logo ChefBox
export default function ChefBoxLogoImage(props: ImageProps) {
  return (
    <Image
      source="@/assets/logoChefBoxBranca.png"
      {...props}
    />
  );
}
