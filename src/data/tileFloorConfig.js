// const palettes = {
//   olive: {
//     background: '#3f5239',
//     line: 'rgba(236,236,234,0.12)',
//     tiles: [[185, 201, 166], [233, 224, 122], [242, 166, 90], [127, 209, 199], [240, 138, 123]],
//   },
//   vivid: {
//     background: '#f6f6f4',
//     line: 'rgba(0,0,0,0.08)',
//     tiles: [[45, 59, 255], [0, 192, 122], [255, 90, 31], [255, 210, 31], [255, 138, 106]],
//   },
// }

// const tileFloorConfig = {
//   palette: 'olive',
//   palettes,
//   cell: 60,
//   half: 22,
//   camera: { D: 1000, F: 700, CH: 300, HY: -60, tilt: -0.35 },
//   hover: { radius: 3.4, maxHeight: 75, decay: 0.965, riseLerp: 0.28, fallLerp: 0.12 },
//   idleTileChance: 0.045,
//   idleTileHeight: 7,
//   enabled: true,
// }

// export default tileFloorConfig


const palettes = {
  ink: {
    background: '#101826',
    line: 'rgba(236,236,234,0.10)',
    tiles: [[255, 210, 31], [255, 112, 52], [0, 200, 140], [75, 110, 255], [240, 138, 123]],
  },
  vivid: {
    background: '#f6f6f4',
    line: 'rgba(0,0,0,0.08)',
    tiles: [[45, 59, 255], [0, 192, 122], [255, 90, 31], [255, 210, 31], [255, 138, 106]],
  },
}

const tileFloorConfig = {
  palette: 'ink',
  palettes,
  cell: 60,
  half: 22,
  camera: { D: 1000, F: 700, CH: 300, HY: -60, tilt: -0.35 },
  hover: { radius: 3.4, maxHeight: 75, decay: 0.965, riseLerp: 0.28, fallLerp: 0.12 },
  idleTileChance: 0.045,
  idleTileHeight: 7,
  enabled: true,
}

export default tileFloorConfig