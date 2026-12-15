const MASTER="high-resolution pixel art game sprite, cute chibi anime character about 3 heads tall, big glossy anime eyes, spiky layered hair with bright highlight bands, chunky oversized shoes, 3/4 front view facing down-left, crisp 1px dark plum-brown outline (not black), 4-tone cel shading lit from top-left, saturated candy colour palette, full body, centered, plain white background";
const NEG="blurry, smeared anti-aliasing, 3D render, realistic proportions, photo, painterly brush strokes, watermark, text, logo, signature, extra fingers, extra limbs, pure black outline, gradient background, cropped feet, multiple characters";
const SHEET="paper-doll character sheet in the same pixel art style: on the left the finished character, then the bald base body in underwear, then separate parts laid out in a grid with white space between them: back hair, front hair, three face expressions (neutral, happy eyes closed, surprised), headgear, top, inner shirt, bottoms, shoes, back accessory, weapon. Every part drawn at the same scale and angle as the finished character, plain white background";
const JOBS=[
 {n:'Swordman',th:'สายดาบ',col:'แดงสตรอว์เบอร์รี เงิน ครีม',t:[
  ['นักดาบพัฟ','Puff Swordman','young swordsman, messy golden spiky hair, red headband with long tails, short red tunic jacket with cream fur collar, brown belt pouch, navy shorts, cream-and-red sneakers, short steel sword'],
  ['อัศวินมาร์ชเมลโล่','Marshmallow Bulwark','knight, golden hair, round white helmet with red plume, puffy marshmallow-white shoulder pads, red tabard over silver chest plate, round star shield on the back, steel sword, armored boots with cream cuffs'],
  ['ราชันย์โล่ดาว','Starshield Paragon','champion knight, golden hair, winged gold circlet, cream-and-gold ornate plate armor with a red star emblem, short red cape, large star-shaped kite shield, long golden star-tipped sword']]},
 {n:'Magician',th:'สายเวท',col:'ลาเวนเดอร์ ฟ้าน้ำแข็ง ทอง',t:[
  ['นักเวทฝึกหัด','Apprentice Magician','apprentice mage girl, long pink twin tails, floppy purple beret with gold pompom, oversized blue robe-coat with gold belt, striped stockings, purple boots, plain wooden staff'],
  ['จอมเวทลูกกวาด','Candy Arcanist','candy mage, pink twin tails, tall bent violet witch hat with star patch, violet robe with candy-stripe trim and short cape, staff topped with a glowing blue orb'],
  ['ผู้คุมดาวตก','Comet Warden','star mage, long silver-white hair, deep indigo wide-brim hat with a shining star on top, lavender layered gown with star embroidery, starry cape, staff with a comet head and golden trail']]},
 {n:'Ranger',th:'สายธนู',col:'เขียวใบไม้ น้ำตาลหนัง',t:[
  ['นักธนูต้นกล้า','Sprout Ranger','young archer, brown hair, green leaf-shaped cap with a sprout, green hooded jacket with leather cross strap, brown shorts, quiver with colourful fletching, small wooden bow'],
  ['พรานลมหวีด','Whistlewind Hunter','wind hunter, brown hair, wide brown hunter hat with long white feather, teal jacket with leaf-shaped shoulder cape, leaf wing ornaments, curved green recurve bow'],
  ['นักแม่นธนูรุ้ง','Prism Marksman','elite archer, long dark-brown hair, ice-blue crystal tiara, royal blue long coat with silver trim, prism glass bow that splits light into a rainbow, crystal-tipped arrows']]},
 {n:'Rogue',th:'สายลอบ',col:'ม่วงหมอก กรมท่า แดงทับทิม',t:[
  ['โจรผ้าพันคอ','Scarf Rogue','street rogue, spiky dark-navy hair, long red scarf blowing to the side, short purple jacket, wrapped forearms, dark shorts with pouches, one short dagger held backhand'],
  ['มือมีดเงาหมอก','Mistknife','shadow rogue, silver hair, grey hood with cat-ear tips, dark layered jacket with red sash, twin daggers, faint grey mist puffs around the feet'],
  ['นักฆ่าจันทร์เสี้ยว','Crescent Reaper','moon assassin, white hair, black hood with golden crescent horns and red trim, bat-wing shaped tattered cape with red lining, crescent sickle weapon']]},
 {n:'Acolyte',th:'สายนักบวช',col:'ขาวครีม ทอง ฟ้าอ่อน',t:[
  ['ผู้ช่วยนักบวช','Acolyte','acolyte girl, long peach-orange hair, white kerchief hood with gold band, cream robe with sky-blue front panel, small gold star mace'],
  ['นักบวชระฆังแก้ว','Bellchime Cleric','cleric, peach hair, white bonnet with a small gold bell, white layered dress with sky-blue trim, tiny white wings on the back, tall staff topped with a golden bell'],
  ['นักบุญขนนก','Featherlight Saint','saint, long pale-gold hair, floating golden halo, white-and-gold gown with feather trims, large soft white wings, staff topped with gold wings and a gem, gentle smile with eyes closed']]}
];
const MOBS=[
 ['เจลโลพิพ','Jellopip','small round mint-green jelly slime with a tiny leaf sprout on top, glossy highlight, cute face, Lv.1 field monster'],
 ['แกะเมฆปุย','Cloudlamb','fluffy sheep whose wool is a white cloud, cream face, tiny brown hooves, cute face'],
 ['มัชโบ','Mushbo','short chubby mushroom creature with red cap and white spots, cream stem body with a face'],
 ['กัมก็อบ','Gumgob','little green gummy goblin with pointy ears, yellow vest, holding a pink swirl lollipop like a club, mischievous grin'],
 ['หนามบี','Thornbee','round fuzzy yellow-black bumblebee with a big stinger and angry eyebrows, translucent wings'],
 ['ปูกาน้ำชา','Kettlecrab','red crab carrying a lilac porcelain teapot as its shell, steam puff from the spout'],
 ['ผีเสื้อตะเกียง','Glimmoth','lavender moth with big soft wings and a glowing lantern-shaped yellow abdomen, sparkles'],
 ['เพบบลู','Pebbloo','round grey pebble creature with a blue crystal growing on its head, sleepy face'],
 ['ค้างคาวซาลาเปา','Bunbat','white steamed bun with small purple bat wings, rosy cheeks, fangs']
];
const BOSSES=[
 ['บรัมเบิ้ล ราชาเยลลี่','Brumble the Jelly King','giant pink jelly slime king with a small gold crown, angry eyebrows, glossy body, boss scale'],
 ['แม่เฒ่ามอสแบ็ก','Mama Mossback','huge old tortoise with a flower garden and tiny trees on her shell, sleepy kind face, boss scale'],
 ['เคานต์โกโก้','Count Cocoa','chocolate noble with a top hat and red cape, body slightly melting at the bottom, smug face, boss scale'],
 ['กรัมเบิ้ลคลาวด์','Grumblecloud','enormous storm-cloud whale floating in the sky, lightning bolts dripping below, grumpy face, world boss scale'],
 ['ฮอลโลว์รูต','Hollowroot','walking ancient tree-island with glowing lantern eyes, a forest on its back and root legs, world boss scale']
];
const PETS=[['ลูกเจี๊ยบพัฟ','Puffchick','tiny round yellow chick'],['มอสลิ่ง','Mossling','baby tortoise with a tiny flower on its shell'],['ลูกหมาเยลลี่','Jellypup','mint jelly puppy with floppy ears'],['แมวโกโก้','Cocoa Cat','brown chocolate kitten with a cream belly'],['เมฆจิ๋ว','Stormling','tiny blue-grey storm cloud with a little lightning bolt'],['แมลงตะเกียง','Lanternbug','small bug with a glowing lantern tail']];
const COST=[['หมวกกระต่ายซาลาเปา','bun-bunny hood with long cream ears'],['บีนนี่หูแมวส้ม','orange knit beanie with cat ears'],['มงกุฎดอกไม้','flower crown'],['หมวกกาน้ำชา','teapot hat'],['ปุยเมฆลอยหัว','small cloud floating above the head'],['หมวกกบ','green frog hood with big eyes'],['ฮู้ดแมวเขียวดอกไม้','green cat-ear hood with a yellow flower']];
