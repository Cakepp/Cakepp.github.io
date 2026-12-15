/* v4.61 QA kit pass: starfall / tempest / galaxy (GD option 1) */
for(const k of['sf_meteor','sfx_nova','sfx_orbit'])SK[k].m=+(SK[k].m*2).toFixed(2);
for(const k of['t_storm','tp_gust','tp_cyclone']){SK[k].m=+(SK[k].m*1.5).toFixed(2);SK[k].sp=Math.round(SK[k].sp*.6)}
for(const k of['gx_orbit','gx_const','gx_rain'])SK[k].m=+(SK[k].m*1.8).toFixed(2);
