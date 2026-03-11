async function exportPack(){

const zip = new JSZip()

const packmeta = {
pack:{
pack_format:15,
description:"Created with Minecraft Texture Studio"
}
}

zip.file(
"pack.mcmeta",
JSON.stringify(packmeta,null,2)
)

for(const texture of editedTextures){

zip.file(
`assets/minecraft/textures/${texture.path}`,
texture.data
)

}

const blob = await zip.generateAsync({type:"blob"})

saveAs(blob,"texturepack.zip")

}