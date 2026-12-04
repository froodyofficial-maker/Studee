/* Studee course content: MYP 4 (Grade 9) Term 1. beats: [headline, core text, scene, key equation?] */
(function(){
const SR=window.SR;
SR.SUBJ={math:{n:'Maths',c:'#6f8dff',v:'--math'},chem:{n:'Chemistry',c:'#b58cff',v:'--chem'},phys:{n:'Physics',c:'#ffb547',v:'--phys'},bio:{n:'Biology',c:'#ff7a9c',v:'--bio'},sci:{n:'Science',c:'#2fd3c1',v:'--sci',all:['chem','phys','bio']}};
const L=[];const add=(s,u,id,t,beats,more,cards,quiz,bot)=>L.push({s,u,id,t,beats,more,cards,quiz,bot});

/* ================= MATHS ================= */
add('math','Number & patterns','m-powers','Powers & indices',[
 ['Powers are repeated multiplication','a³ means a × a × a. The small number (the index) counts how many a’s are multiplied.',{type:'powers',mode:'laws',op:'mul',m:3,n:2},'a³ = a × a × a'],
 ['Multiply → add the powers','Line up a³ and a²: that is 5 a’s in a row. Same base? Add the indices.',{type:'powers',mode:'laws',op:'mul',m:4,n:3},'aᵐ × aⁿ = aᵐ⁺ⁿ'],
 ['Divide → subtract the powers','Matching a’s on top and bottom cancel. What’s left is the difference.',{type:'powers',mode:'laws',op:'div',m:5,n:2},'aᵐ ÷ aⁿ = aᵐ⁻ⁿ'],
 ['Zero and negative powers','Walk down the ladder: each step divides by 2. Keep going past 2¹ and you land on 2⁰ = 1, then fractions.',{type:'powers',mode:'ladder',e:0},'a⁰ = 1   a⁻ⁿ = 1/aⁿ']],
 ['Power of a power: (aᵐ)ⁿ = aᵐⁿ, multiply the indices.','(ab)ⁿ = aⁿbⁿ and (a/b)ⁿ = aⁿ/bⁿ.','Negative power of a fraction flips it: (2/3)⁻² = (3/2)² = 9/4.','Laws only work with the SAME base: 2³ × 3² cannot be combined.','Simplify coefficients and powers separately: 3x² × 4x⁵ = 12x⁷.'],
 [['What is 5⁰?','1. Anything (except 0) to the power 0 is 1.'],['Simplify x⁷ ÷ x³','x⁴ (subtract powers)'],['Write 3⁻² as a fraction','1/9'],['(y²)⁴ = ?','y⁸ (multiply powers)']],
 [['Simplify 2⁵ × 2³',['2⁸','2¹⁵','4⁸','2²'],0,'Same base, multiply → add the powers: 5 + 3 = 8.'],['What is 4⁻¹?',['−4','1/4','0','−1/4'],1,'A negative power means “one over”: 4⁻¹ = 1/4.'],['(a³)² equals',['a⁵','a⁹','a⁶','2a³'],2,'Power of a power: multiply 3 × 2 = 6.']],
 {q:'Wait, so 2⁰ is zero, right? Because zero times anything is zero??',k:['1','one','divide','pattern','halv','2⁰','ladder']});
add('math','Number & patterns','m-prop','Direct & inverse proportion',[
 ['Direct: both grow together','Twice the tickets, twice the cost. y = kx. The graph is a straight line through the origin.',{type:'prop',mode:'direct',k:5,x:4},'y = kx'],
 ['Inverse: one up, one down','Twice the workers, half the time. y = k/x. The graph is a curve that never touches the axes.',{type:'prop',mode:'inverse',k:12,x:3},'y = k / x'],
 ['Find k first','Use one known pair to find k, then use k to answer anything. Direct: k = y ÷ x. Inverse: k = x × y.',{type:'prop',mode:'direct',k:3,x:6},'k = y/x  or  k = xy']],
 ['Symbol ∝ means “is proportional to”: y ∝ x becomes y = kx.','Can also be proportional to powers: y ∝ x² → y = kx² (area of a pizza vs radius).','Inverse square: y ∝ 1/x² (light gets dimmer with distance).','Check: direct → ratio y/x constant. Inverse → product xy constant.'],
 [['Direct proportion graph looks like…','A straight line through (0, 0).'],['If y ∝ 1/x and x triples, y…','is divided by 3.'],['y = 20 when x = 4, y ∝ x. Find k.','k = 20 ÷ 4 = 5']],
 [['4 friends finish a pizza in 12 min. How long for 6 friends (inverse)?',['18 min','8 min','10 min','16 min'],1,'k = 4 × 12 = 48 friend-minutes. 48 ÷ 6 = 8 min.'],['y ∝ x and y = 15 when x = 3. Find y when x = 7.',['35','21','45','10'],0,'k = 15/3 = 5, so y = 5 × 7 = 35.']],
 {q:'So inverse proportion means when x goes up, y also goes up but backwards?? like moonwalking?',k:['decreas','down','product','constant','k/x','half','double']});
add('math','Number & patterns','m-patterns','Number patterns & sequences',[
 ['A sequence is a list with a rule','Spot the rule by looking at what happens between neighbours.',{type:'seq',mode:'arith',a:2,d:3}],
 ['Term-to-term vs position-to-term','“Add 3 each time” tells you the next term. The nth-term rule tells you ANY term instantly.',{type:'seq',mode:'arith',a:5,d:5},'Tₙ = 5n'],
 ['Three families','Add the same → arithmetic. Multiply by the same → geometric. Differences change steadily → quadratic.',{type:'seq',mode:'geo',a:1,r:2}]],
 ['Write the position n above each term to compare.','Test your rule on two terms you know.','Special sequences: square numbers 1, 4, 9, 16…; triangular numbers 1, 3, 6, 10…; Fibonacci 1, 1, 2, 3, 5, 8…','To check if a number is in a sequence, set the nth term equal to it and see if n is a whole number.'],
 [['Next term: 1, 4, 9, 16, …','25 (square numbers)'],['Term-to-term rule of 7, 11, 15, 19','+4'],['Fibonacci rule','Each term is the sum of the two before.']],
 [['Which sequence is geometric?',['3, 6, 9, 12','3, 6, 12, 24','3, 5, 9, 15','3, 4, 6, 9'],1,'Each term is ×2: multiplying by the same number = geometric.'],['Is 52 in the sequence 4n + 2?',['Yes, n = 12.5','Yes, n = 13','No','Yes, n = 50'],2,'4n + 2 = 52 → n = 12.5, not a whole number, so no.']],
 {q:'Is a sequence just numbers that are, like, standing in a queue?',k:['rule','pattern','term','next','nth','difference']});
add('math','Number & patterns','m-arith','Arithmetic sequences',[
 ['Same jump every time','An arithmetic sequence adds (or subtracts) the same common difference d each step.',{type:'seq',mode:'arith',a:3,d:4},'d = T₂ − T₁'],
 ['The nth-term formula','Start at a, then add d (n − 1) times.',{type:'seq',mode:'arith',a:7,d:-2},'Tₙ = a + (n − 1)d'],
 ['Tidy it up','3 + (n − 1)×4 simplifies to 4n − 1. The number in front of n is always d.',{type:'seq',mode:'arith',a:3,d:4},'Tₙ = dn + (a − d)']],
 ['Graph of an arithmetic sequence = points on a straight line (gradient d).','Finding n: solve a + (n − 1)d = value.','Real life: taxi fares, savings with a fixed weekly amount, seats in rows of a theatre.','Negative d → decreasing sequence.'],
 [['nth term of 5, 8, 11, 14','3n + 2'],['20th term of 2, 6, 10, …','2 + 19×4 = 78'],['What is d for 10, 7, 4, 1?','d = −3']],
 [['nth term of 6, 11, 16, 21?',['5n + 1','6n + 5','n + 5','5n + 6'],0,'d = 5 → 5n; 5×1 = 5, need 6, so +1.'],['Which term of 3, 7, 11, … is 79?',['19th','20th','21st','18th'],1,'4n − 1 = 79 → n = 20.']],
 {q:'An arithmetic sequence is when you do maths with a sequins dress, yes?',k:['same','common','difference','add','constant','a + (n']});
add('math','Number & patterns','m-quad','Quadratic sequences',[
 ['Differences that change','In 2, 5, 10, 17 the gaps are 3, 5, 7: not constant, but they change steadily.',{type:'seq',mode:'quad',qa:1,qb:0,qc:1}],
 ['Look one level deeper','The second differences are constant. That’s the fingerprint of a quadratic sequence.',{type:'seq',mode:'quad',qa:2,qb:-1,qc:3},'2nd diff = 2a'],
 ['Build the nth term','Half the second difference gives the n² coefficient. Subtract an² from the sequence, and what’s left is arithmetic.',{type:'seq',mode:'quad',qa:1,qb:3,qc:-2},'Tₙ = an² + bn + c']],
 ['Step 1: a = second difference ÷ 2.','Step 2: list an² for n = 1, 2, 3… and subtract from the terms.','Step 3: the leftover is linear (bn + c): find it like an arithmetic sequence.','Graph of a quadratic sequence lies on a parabola.','Real life: number of handshakes, tiles in growing square patterns.'],
 [['Second difference of n² sequence?','2'],['2nd difference 6 → coefficient of n²?','3'],['Next term: 3, 8, 15, 24, …','35 (gaps 5, 7, 9, 11)']],
 [['nth term of 1, 4, 9, 16?',['n²','2n − 1','n² + 1','4n − 3'],0,'Square numbers.'],['A sequence has 2nd difference 4. The n² coefficient is…',['4','2','8','1'],1,'Half of the second difference.']],
 {q:'Quadratic sequence… is it a sequence shaped like a square? quad = 4 = square??',k:['second','difference','n²','constant','squared']});
add('math','Number & patterns','m-geo','Geometric sequences',[
 ['Multiply by the same number','Each term is the last one × r, the common ratio.',{type:'seq',mode:'geo',a:3,r:2},'r = T₂ ÷ T₁'],
 ['Explosive growth','With r > 1 terms rocket upwards (think viral videos). With 0 < r < 1 they shrink towards zero.',{type:'seq',mode:'geo',a:64,r:.5}],
 ['The formula','Start at a, multiply by r (n − 1) times.',{type:'seq',mode:'geo',a:2,r:3},'Tₙ = a × rⁿ⁻¹']],
 ['Negative r makes terms alternate sign: 2, −4, 8, −16.','Real life: bacteria doubling, compound interest, radioactive decay (halving).','Compare: arithmetic grows by adding; geometric grows by multiplying, so geometric always wins in the long run if r > 1.'],
 [['Common ratio of 5, 15, 45, …','r = 3'],['8th term of 1, 2, 4, …','2⁷ = 128'],['Is 100, 50, 25 geometric?','Yes, r = 1/2']],
 [['Next term: 2, 6, 18, …',['24','36','54','72'],2,'× 3 each time: 18 × 3 = 54.'],['T₅ of a = 4, r = 2?',['64','32','40','128'],0,'4 × 2⁴ = 64.']],
 {q:'Geometric sequence is when shapes line up in order, triangle, square, pentagon, right?',k:['multipl','ratio','times','same number','r']});
add('math','Number & patterns','m-series','Arithmetic series',[
 ['Series = add the terms up','A sequence lists terms. A series is their total.',{type:'seq',mode:'series',a:1,d:1}],
 ['The pairing trick','Write the series forwards and backwards. Each column adds to (first + last). n columns, then halve.',{type:'seq',mode:'series',a:2,d:3},'Sₙ = n/2 × (first + last)'],
 ['When you don’t know the last term','Last term = a + (n − 1)d, so substitute it in.',{type:'seq',mode:'series',a:5,d:2},'Sₙ = n/2 × (2a + (n − 1)d)']],
 ['Gauss (age ~9) added 1 to 100 instantly: 50 pairs of 101 = 5050.','Check with a small case you can add by hand.','Real life: total savings over weeks, total seats in a stadium with rows growing by a fixed amount.'],
 [['Sum of 1 + 2 + … + 10','55'],['S formula with first & last','n/2 × (a + l)'],['Sequence vs series?','Sequence = list, series = sum']],
 [['Sum of 3 + 7 + 11 + … (10 terms)?',['210','200','190','230'],0,'10/2 × (2×3 + 9×4) = 5 × 42 = 210.'],['1 + 2 + 3 + … + 20 = ?',['200','210','190','400'],1,'20/2 × 21 = 210.']],
 {q:'A series is a TV show. So arithmetic series is a maths TV show? I would watch.',k:['sum','add','total','n/2','pair']});
add('math','Number & patterns','m-compound','Compound interest',[
 ['Interest on interest','Each year you earn a % of what you have now, including last year’s interest. The bars grow faster and faster.',{type:'growth',P:1000,r:8,n:15,dep:false},'A = P(1 + r/100)ⁿ'],
 ['Simple vs compound','Simple interest only pays on the original amount (the dashed line). Compound pulls away over time.',{type:'growth',P:1000,r:12,n:25,dep:false}],
 ['Depreciation runs it backwards','Cars and phones lose a % of value each year: use (1 − r/100).',{type:'growth',P:20000,r:15,n:8,dep:true},'A = P(1 − r/100)ⁿ']],
 ['Multiplier: 5% increase → × 1.05; 5% decrease → × 0.95.','Interest = final amount − starting amount.','Compounding monthly: use r/12 and 12n.','It’s a geometric sequence with r = 1 + rate.'],
 [['Multiplier for 3% growth','1.03'],['$500 at 10% for 2 years (compound)','500 × 1.1² = $605'],['Why compound beats simple?','You earn interest on interest.']],
 [['$2000 at 5% compound for 3 years ≈ ?',['$2300','$2315.25','$2310','$2205'],1,'2000 × 1.05³ = 2315.25.'],['A $10,000 car loses 20% a year. Value after 2 years?',['$6000','$6400','$8000','$7200'],1,'10000 × 0.8² = 6400.']],
 {q:'Compound interest is when your money gets interested in compounds? Like chemistry?',k:['interest on interest','percent','multipl','grow','1 +','previous','total']});
add('math','Linear relationships','m-linear','Linear functions y = mx + c',[
 ['Every straight line has a recipe','m is the steepness (gradient). c is where the line crosses the y-axis.',{type:'plane',mode:'line',m:2,c:1},'y = mx + c'],
 ['Gradient = rise ÷ run','Go 1 across, see how far you go up. Positive goes uphill, negative goes downhill.',{type:'plane',mode:'line',m:-1.5,c:3}],
 ['The other form: ax + by + d = 0','Same line, different look. Rearrange to y = … to read the gradient and intercept.',{type:'type',_:0},''],
 ['Lines in real life','Cost = rate × distance + call-out fee. The gradient is the rate, the intercept is the fixed fee.',{type:'plane',mode:'line',m:1.5,c:2,range:[-1,10,-1,16]},'C = 1.5d + 2']],
 ['Horizontal lines: y = c (gradient 0). Vertical lines: x = k (gradient undefined).','Gradient from two points: (y₂ − y₁)/(x₂ − x₁).','Plotting: make a table of values (x = −2…2), or plot c then use the gradient.','Converting 2x + 3y − 6 = 0: 3y = −2x + 6 → y = −2/3 x + 2.','In context, the gradient has units (e.g. $ per km) and the intercept is the starting value.'],
 [['Gradient of y = −3x + 5','−3'],['y-intercept of y = 4x − 7','(0, −7)'],['Rewrite x + 2y − 8 = 0 as y = …','y = −½x + 4'],['Gradient of a horizontal line','0']],
 [['Line through (0, 2) and (3, 8). Gradient?',['2','3','6','1/2'],0,'(8 − 2)/(3 − 0) = 2.'],['A taxi: $3 per km + $5 fee. Equation?',['C = 5d + 3','C = 3d + 5','C = 8d','d = 3C + 5'],1,'Rate is the gradient (3), fixed fee is the intercept (5).'],['Gradient of 4x + 2y + 6 = 0?',['4','−2','2','−4'],1,'2y = −4x − 6 → y = −2x − 3.']],
 {q:'In y = mx + c, is m for Mario and c for coins?',k:['gradient','slope','steep','intercept','crosses','y-axis']});
add('math','Linear relationships','m-sim','Simultaneous equations',[
 ['Two rules, one answer','Each equation is a line. The point where they cross satisfies both at once.',{type:'plane',mode:'sim',m1:1,c1:1,m2:-1,c2:5}],
 ['Solve by elimination','Add or subtract the equations so one letter disappears, solve, then substitute back.',{type:'plane',mode:'sim',m1:2,c1:-3,m2:-.5,c2:2},'x + y = 5,  x − y = 1 → 2x = 6'],
 ['Solve by substitution','If one equation says y = …, plug it into the other.',{type:'plane',mode:'sim',m1:3,c1:-2,m2:1,c2:2},'y = 3x − 2 into y = x + 2'],
 ['No crossing, no solution','Parallel lines never meet: no solution. The same line twice: infinitely many.',{type:'plane',mode:'sim',m1:1,c1:-2,m2:1,c2:2}]],
 ['Always check your answer in BOTH original equations.','Make coefficients match by multiplying an equation first (e.g. ×2).','Same sign → subtract; different signs → add.','Real life: two phone plans: where do they cost the same? Break-even points.'],
 [['Where two lines cross =','the solution to both equations'],['Parallel lines → how many solutions?','None'],['Solve x + y = 10, x − y = 2','x = 6, y = 4']],
 [['Solve 2x + y = 11 and x − y = 1',['x = 4, y = 3','x = 3, y = 5','x = 5, y = 1','x = 4, y = 4'],0,'Add: 3x = 12 → x = 4, y = 3.'],['Plan A: $20 + $2/GB. Plan B: $5/GB. Same cost at…',['4 GB','5 GB','6.67 GB','10 GB'],2,'20 + 2g = 5g → 3g = 20 → g ≈ 6.67.']],
 {q:'Simultaneous equations… is it two equations that say the same word at the same time? JINX?',k:['both','cross','intersect','eliminat','substitut','same time','two equations']});
add('math','Linear relationships','m-ineq','Inequalities & interval notation',[
 ['Not one answer: a range','x > 2 means every number bigger than 2. Watch the ball: it glows when it’s a solution.',{type:'numline',mode:'gt',a:2,b:6,ia:false,ib:true},'x > 2'],
 ['Open or closed circle?','> or < means the end is not included (open ○). ≥ or ≤ means it is (filled ●).',{type:'numline',mode:'gt',a:-1,b:6,ia:true,ib:true},'x ≥ −1'],
 ['Double inequality','−2 < x ≤ 5 traps x between two values: both must be true (AND).',{type:'numline',mode:'and',a:-2,b:5,ia:false,ib:true},'(−2, 5]'],
 ['Compound “or”','x < −3 or x > 4: two separate pieces. Interval notation joins them with ∪.',{type:'numline',mode:'or',a:-3,b:4,ia:false,ib:false},'(−∞, −3) ∪ (4, ∞)']],
 ['Solve like equations, BUT: multiplying or dividing by a negative flips the sign. −2x < 6 → x > −3.','Interval notation: ( ) excludes, [ ] includes, ∞ always gets ( ).','Double inequality: do the same thing to all three parts: 1 < 2x + 3 ≤ 9 → −1 < x ≤ 3.','Real life: speed limits (40 ≤ v ≤ 100), budgets, safe temperature ranges.'],
 [['x ≤ 4 in interval notation','(−∞, 4]'],['Solve −3x > 12','x < −4 (flip!)'],['Filled circle means','the end value is included']],
 [['Interval notation for 1 ≤ x < 7',['(1, 7)','[1, 7)','[1, 7]','(1, 7]'],1,'≤ includes 1 → [, < excludes 7 → ).'],['Solve 5 − 2x ≥ 1',['x ≥ 2','x ≤ 2','x ≤ −2','x ≥ −2'],1,'−2x ≥ −4 → divide by −2, flip: x ≤ 2.']],
 {q:'Why do you flip the sign when you divide by a negative? Is the sign just dizzy?',k:['negative','revers','flip','order','opposite','bigger','smaller']});
add('math','Linear relationships','m-ineqgraph','Graphing inequalities',[
 ['Lines become regions','y > x − 1 is every point ABOVE the line. Shade the side that works.',{type:'plane',mode:'region',m:1,c:-1,op:'>',pts:[{x:-2,y:3}]}],
 ['Dashed or solid?','< or > → dashed line (points on the line don’t count). ≤ or ≥ → solid line.',{type:'plane',mode:'region',m:-.5,c:2,op:'≤',pts:[{x:3,y:-2}]}],
 ['Test a point','Unsure which side? Pick a point like (0, 0), substitute, and see if it’s true.',{type:'plane',mode:'region',m:2,c:-3,op:'<',pts:[{x:0,y:0}]}]],
 ['Several inequalities together: the solution is where all shaded regions overlap.','Vertical boundary x > 2 → shade right; horizontal y ≤ 3 → shade below.','Linear programming (later!) finds best points inside such regions, like maximising profit.'],
 [['y ≥ 2x + 1: dashed or solid?','Solid'],['y < 3: shade which side?','Below the line y = 3'],['Easiest test point','(0, 0), if it’s not on the line']],
 [['Does (1, 5) satisfy y > 2x + 1?',['Yes','No','Only on the line','Can’t tell'],0,'2(1) + 1 = 3, and 5 > 3. Yes.'],['Region for y ≤ −x + 4 is…',['above a dashed line','below a solid line','above a solid line','below a dashed line'],1,'≤ → solid, “less than y” → below.']],
 {q:'When you graph an inequality, why do you colour stuff in? Is it a colouring book?',k:['region','shade','solution','side','above','below','dashed','solid']});
add('math','Data & the plane','m-scatter','Scatter plots & correlation',[
 ['Each dot is one pair of data','A scatter plot shows if two things are related, e.g. hours revised vs test score.',{type:'scatter',s:.8,seed:4,xl:'hours revised',yl:'score'}],
 ['Types of correlation','Uphill = positive. Downhill = negative. Random cloud = none. Tight = strong, spread = weak.',{type:'scatter',s:-.7,seed:9,xl:'phone time',yl:'sleep'}],
 ['Correlation ≠ causation','Ice-cream sales and sunburns both rise together, because of sunny days, not because ice cream burns you!',{type:'scatter',s:.55,seed:2,xl:'ice creams sold',yl:'sunburns'}]],
 ['The correlation coefficient r goes from −1 (perfect negative) to +1 (perfect positive). Near 0 = no linear link.','Outliers: points far from the pattern; check for mistakes before removing.','Use ICT (Desmos, GeoGebra, spreadsheets) to plot big datasets quickly.'],
 [['Taller people, bigger shoes: correlation?','Positive'],['Points scattered randomly','No correlation'],['Correlation proves cause?','No: a third factor may cause both.']],
 [['Temperature vs hot-chocolate sales?',['positive','negative','none','perfect'],1,'Hotter days → fewer hot chocolates: negative.'],['Points close to a downhill line show…',['weak positive','strong negative','no correlation','strong positive'],1,'Close to a line = strong; downhill = negative.']],
 {q:'A scatter plot is when you throw dots at the paper like confetti? Party maths?',k:['relationship','correlation','pair','two variables','positive','negative','trend']});
add('math','Data & the plane','m-bestfit','Line of best fit & predictions',[
 ['Draw through the middle','A line of best fit follows the trend with about as many points above as below.',{type:'scatter',s:.85,seed:5,px:5,xl:'hours revised',yl:'score'}],
 ['Predict inside the data','Reading values within the data range (interpolation) is fairly reliable.',{type:'scatter',s:.85,seed:5,px:4,xl:'hours revised',yl:'score'}],
 ['Careful outside it','Going beyond the data (extrapolation) is risky: the trend might not continue.',{type:'scatter',s:.85,seed:5,px:9.8,xl:'hours revised',yl:'score'}]],
 ['The line should pass through the mean point (x̄, ȳ).','Find its equation from two points on the line: gradient = rise/run, intercept from y = mx + c.','The gradient means “change in y per 1 unit of x” in context (e.g. +6 marks per hour).','Strong correlation → more accurate predictions.'],
 [['Interpolation is…','predicting inside the data range'],['Why is extrapolation risky?','The pattern may not continue beyond the data.'],['Best fit line passes through…','the mean point']],
 [['Best fit: score = 6h + 40. Predicted score for 5 h?',['70','46','30','74'],0,'6 × 5 + 40 = 70.'],['Predicting someone’s height at age 40 from data on ages 5–15 is…',['interpolation','extrapolation','correlation','causation'],1,'40 is far outside the data.']],
 {q:'Line of best fit is the line where the coolest dots stand? Like a VIP line?',k:['trend','middle','through','predict','above','below','balance','mean']});
add('math','Data & the plane','m-plane','The Cartesian plane & ICT graphing',[
 ['Two number lines, one map','x goes across, y goes up. Every point has an address (x, y). Drag the dot!',{type:'plane',mode:'pts',show:'plot',pts:[{x:3,y:2}]}],
 ['Four quadrants','Signs tell you the quadrant: (+, +) top right is I, then go anticlockwise.',{type:'plane',mode:'pts',show:'plot',pts:[{x:-4,y:-3}]}],
 ['Let the computer draw','Tools like Desmos or GeoGebra plot equations instantly, so you can explore what m and c do.',{type:'plane',mode:'line',m:.5,c:-1}]],
 ['Origin = (0, 0).','“Along the corridor, then up the stairs”: x before y.','ICT: type y = 2x + 1 in Desmos; add a slider for m to see the line rotate.','Coordinates model maps: city grids, game levels, GPS.'],
 [['Which quadrant is (−2, 5)?','Quadrant II'],['First number in (x, y)','x: horizontal position'],['Point on the y-axis has x = ?','0']],
 [['(4, −1) lies in quadrant…',['I','II','III','IV'],3,'x positive, y negative → IV (bottom right).'],['A point 3 left and 2 up from the origin',['(3, −2)','(−3, 2)','(2, −3)','(−2, 3)'],1,'Left = negative x, up = positive y.']],
 {q:'Cartesian plane… is that an aeroplane made by a guy named Cartesian?',k:['axis','axes','coordinate','x','y','origin','quadrant','grid']});
add('math','Data & the plane','m-dist','Distance between two points',[
 ['It’s secretly Pythagoras','Draw the right-angled triangle: across is Δx, up is Δy, the slanted side is the distance.',{type:'plane',mode:'pts',show:'dist',pts:[{x:-3,y:-2},{x:3,y:4}]},'d = √(Δx² + Δy²)'],
 ['Drag and watch','Move A and B: the legs change and the distance updates.',{type:'plane',mode:'pts',show:'dist',pts:[{x:-4,y:1},{x:2,y:-3}]}],
 ['Real distances','On a map grid, this gives straight-line (“as the crow flies”) distance between two places.',{type:'plane',mode:'pts',show:'dist',pts:[{x:0,y:0},{x:4,y:3}]},'d = √((x₂ − x₁)² + (y₂ − y₁)²)']],
 ['Order doesn’t matter: squaring removes negatives.','Leave as a surd (√45 = 3√5) if asked for exact answers.','Road distance is usually longer: one-way roads and traffic signals change routes (see the hospital-routes project).','Famous Pythagorean triples: 3-4-5, 5-12-13, 8-15-17.'],
 [['Distance (0,0) to (3,4)','5'],['Distance (1,2) to (4,6)','5'],['Which theorem?','Pythagoras']],
 [['Distance from (−1, 2) to (5, 10)?',['10','14','8','√28'],0,'Δx = 6, Δy = 8 → √100 = 10.'],['Distance from (2, 3) to (2, 9)?',['6','√6','12','36'],0,'Same x: just subtract y’s.']],
 {q:'To find distance between two points you just count the dots between them, right?',k:['pythagoras','squar','root','√','difference','triangle']});
add('math','Data & the plane','m-mid','Midpoints',[
 ['Halfway is an average','The midpoint’s x is the average of the x’s; its y is the average of the y’s.',{type:'plane',mode:'pts',show:'mid',pts:[{x:-4,y:-2},{x:4,y:4}]},'M = ((x₁+x₂)/2, (y₁+y₂)/2)'],
 ['Try it','Drag the endpoints: the midpoint always sits exactly halfway.',{type:'plane',mode:'pts',show:'mid',pts:[{x:-5,y:3},{x:3,y:-3}]}],
 ['Use it backwards','Know the midpoint and one end? The other end is the same step again.',{type:'plane',mode:'pts',show:'mid',pts:[{x:-2,y:-1},{x:4,y:3}]}]],
 ['Missing end B: B = 2M − A (do x and y separately).','Midpoints help find the centre of a circle from a diameter, or a fair meeting spot.','Perpendicular bisector: the line through the midpoint at right angles to AB: every point on it is equally far from A and B.'],
 [['Midpoint of (2, 4) and (6, 10)','(4, 7)'],['M = (3, 1), A = (1, −2). B = ?','(5, 4)'],['Midpoint = average of…','the coordinates']],
 [['Midpoint of (−3, 5) and (7, −1)?',['(2, 2)','(5, 3)','(4, 4)','(2, 3)'],0,'(−3+7)/2 = 2, (5−1)/2 = 2.'],['Midpoint is (0, 0) and one end is (4, −6). Other end?',['(−4, 6)','(2, −3)','(4, 6)','(−2, 3)'],0,'Step from A to M is (−4, +6); repeat it.']],
 {q:'Midpoint is the point in the middle of… a sandwich? like the cheese?',k:['halfway','average','middle','add','divide by 2','/2','half']});
add('math','Data & the plane','m-parperp','Parallel & perpendicular lines',[
 ['Parallel: same gradient','Lines that never meet climb at the same rate, so they have equal m.',{type:'plane',mode:'pp',rel:'par',pts:[{x:-4,y:-2},{x:2,y:1},{x:0,y:3}]},'m₁ = m₂'],
 ['Perpendicular: flip and negate','At right angles, the gradient is the negative reciprocal. Multiply them: always −1.',{type:'plane',mode:'pp',rel:'perp',pts:[{x:-4,y:-2},{x:2,y:1},{x:1,y:-1}]},'m₁ × m₂ = −1'],
 ['Drag and test','Move the points: the violet line keeps its relationship to the green one.',{type:'plane',mode:'pp',rel:'perp',pts:[{x:-3,y:3},{x:3,y:-1},{x:0,y:-3}]}]],
 ['Negative reciprocal of 2/3 is −3/2; of −4 is 1/4.','Equation of a parallel line through (a, b): y − b = m(x − a).','Horizontal and vertical lines are perpendicular (special case: the product rule fails because vertical m is undefined).','Real life: road grids, building corners, ramps.'],
 [['Parallel to y = 3x + 1','any y = 3x + c'],['Perpendicular gradient to 4','−1/4'],['Product of perpendicular gradients','−1']],
 [['Which is perpendicular to y = 2x − 5?',['y = 2x + 1','y = −2x','y = −½x + 3','y = ½x'],2,'2 × (−½) = −1.'],['Line parallel to y = −3x + 2 through (0, 7)?',['y = 3x + 7','y = −3x + 7','y = −3x + 2','y = ⅓x + 7'],1,'Same gradient −3, intercept 7.']],
 {q:'Parallel lines are lines that are best friends, so they hold hands and meet up?',k:['same gradient','never meet','equal','reciprocal','−1','right angle','90']});
add('math','Data & the plane','m-short','Shortest distance: point to line',[
 ['The shortcut is at 90°','Of all paths from P to the line, the shortest hits it at a right angle. The grey paths are longer.',{type:'plane',mode:'short',m:.5,c:-1,pts:[{x:-1,y:4}]}],
 ['The formula','For y = mx + c and point (x₀, y₀).',{type:'plane',mode:'short',m:-1,c:1,pts:[{x:3,y:3}]},'d = |mx₀ − y₀ + c| ÷ √(m² + 1)'],
 ['Why we care','Closest hospital to a road, nearest point of a coastline, shortest path for a delivery robot.',{type:'plane',mode:'short',m:2,c:-2,pts:[{x:-3,y:2}]}]],
 ['Method without formula: 1) find the perpendicular gradient, 2) write the line through P, 3) solve simultaneously to get the foot F, 4) distance PF.','For ax + by + d = 0: distance = |ax₀ + by₀ + d| ÷ √(a² + b²).','Distance from (x₀, y₀) to a horizontal line y = k is just |y₀ − k|.'],
 [['Shortest path from point to line meets it at…','a right angle'],['Distance from (2, 7) to y = 3','4'],['Steps without formula','⟂ gradient → line through P → intersect → distance']],
 [['Distance from (3, 4) to the line 3x + 4y − 0 = 0?',['5','25','7','1'],0,'|9 + 16| ÷ √25 = 25 ÷ 5 = 5.'],['Distance from (−2, 1) to x = 4?',['2','6','3','4'],1,'Horizontal distance: 4 − (−2) = 6.']],
 {q:'Shortest distance from a point to a line… do you just walk diagonally because diagonal is faster?',k:['perpendicular','right angle','90','straight','formula','foot']});

/* ================= CHEMISTRY ================= */
add('chem','The periodic table','c-table','Modern periodic table: groups & periods',[
 ['Ordered by atomic number','The table lists elements by proton number. Colours show families.',{type:'ptable',mode:'cat'}],
 ['Groups go down','Elements in the same column have the same number of outer electrons, so they react alike.',{type:'ptable',mode:'groups',g:1}],
 ['Periods go across','The row number tells you how many electron shells the atom has.',{type:'ptable',mode:'periods',p:3}],
 ['Tap to explore','Tap any element to see its group, period and (for the first 20) its electron shells.',{type:'ptable',mode:'cat',sel:17}]],
 ['Mendeleev (1869) left gaps for undiscovered elements and predicted their properties.','Group 1 = 1 outer electron, Group 2 = 2, Group 13 = 3 … Group 17 = 7, Group 18 = full shell.','Electron configuration of Na (11): 2, 8, 1 → period 3, group 1.','Lanthanides & actinides sit in the separate f-block rows.'],
 [['What sets the order of the table?','Atomic (proton) number'],['Same group means…','same number of outer electrons, similar reactions'],['Period number tells you…','number of electron shells']],
 [['Element with configuration 2, 8, 7 is in…',['group 7, period 2','group 17, period 3','group 3, period 17','group 8, period 7'],1,'3 shells → period 3; 7 outer electrons → group 17 (chlorine).'],['Elements in a group have the same…',['mass','number of shells','number of outer electrons','number of neutrons'],2,'That’s why they react similarly.']],
 {q:'The periodic table is a table where you eat periodically? Like lunch every day?',k:['atomic number','proton','group','period','column','row','electron']});
add('chem','The periodic table','c-families','Metal & non-metal families',[
 ['Group 1: alkali metals','Soft, shiny, very reactive. One outer electron to lose. More reactive as you go down.',{type:'ptable',mode:'family',fam:'1'}],
 ['Group 2 & transition metals','Group 2 lose two electrons. Transition metals are hard, dense, make coloured compounds and act as catalysts.',{type:'ptable',mode:'family',fam:'tm'}],
 ['Group 17: halogens','Coloured, toxic non-metals with 7 outer electrons. They grab one more. Less reactive going down.',{type:'ptable',mode:'family',fam:'17'}],
 ['Group 18: noble gases','Full outer shell, so they barely react. Used in lights, balloons and welding.',{type:'ptable',mode:'family',fam:'18'}]],
 ['Alkali metals + water → metal hydroxide + hydrogen (alkaline solution).','Halogens: F₂ pale yellow gas, Cl₂ green gas, Br₂ red-brown liquid, I₂ grey solid / purple vapour.','A more reactive halogen displaces a less reactive one from its salt: Cl₂ + 2KBr → 2KCl + Br₂.','Transition metals: iron (catalyst in Haber process), copper (wires), nickel, chromium.'],
 [['Group 1 reactivity down the group?','Increases'],['Halogen reactivity down the group?','Decreases'],['Why are noble gases unreactive?','Full outer shell']],
 [['Which is stored under oil because it reacts with air and water?',['copper','sodium','argon','iron'],1,'Alkali metals react fast with moisture/oxygen.'],['Which halogen is most reactive?',['iodine','bromine','chlorine','fluorine'],3,'Reactivity decreases down group 17.']],
 {q:'Noble gases are gases that got knighted by the queen? Sir Neon?',k:['full','outer shell','unreactive','stable','group 18','electron']});
add('chem','The periodic table','c-ewaste','Mining metals & e-waste',[
 ['Your phone is a mine','Phones and laptops hold lithium, cobalt, copper, gold and rare earths. Tap the tiles.',{type:'tiles',items:[{k:'Li',t:'Lithium',d:'Battery. Mining uses huge amounts of water in dry regions.',c:'#ff9ccf'},{k:'Co',t:'Cobalt',d:'Battery cathode. Often mined in unsafe conditions, sometimes by children.',c:'#5b8cff'},{k:'Cu',t:'Copper',d:'Wiring. Open-pit mines scar land and pollute rivers with acid.',c:'#e08a5a'},{k:'Au',t:'Gold',d:'Connectors. Mining can release mercury and cyanide.',c:'#ffd84f'},{k:'Pb',t:'Lead',d:'Lead-acid car batteries. Toxic to the brain and kidneys if dumped.',c:'#8f8fa0'},{k:'Nd',t:'Neodymium',d:'Magnets in speakers & motors. Rare-earth mining leaves radioactive waste.',c:'#B48CFF'}]}],
 ['Throwing it away has a cost','Dumped e-waste leaks lead, mercury and cadmium into soil and water. Burning it releases toxic fumes.',{type:'tiles',items:[{k:'Soil',t:'Heavy metals',d:'Lead and cadmium seep into soil and crops.',c:'#c9b37a'},{k:'Water',t:'Groundwater',d:'Battery acids and metals poison wells and rivers.',c:'#5b8cff'},{k:'Air',t:'Open burning',d:'Burning cables for copper releases dioxins.',c:'#ff6b4a'},{k:'Health',t:'People',d:'Informal recyclers face lung, skin and nerve damage.',c:'#ff4d6d'}]}],
 ['Reduce, repair, recycle','Recycling recovers metals with far less damage than mining new ore, and keeps toxins out of landfill.',{type:'tiles',items:[{k:'Repair',t:'Keep it longer',d:'Every extra year of use avoids mining for a new device.',c:'#95FF50'},{k:'Recycle',t:'Certified e-waste',d:'Proper facilities recover gold, copper, cobalt safely.',c:'#3ee0b5'},{k:'Return',t:'Battery take-back',d:'Lithium batteries can start fires in bins: return them.',c:'#FFB23F'}]}]],
 ['Ores are rocks containing enough metal to be worth extracting.','A tonne of old phones contains far more gold than a tonne of gold ore.','Lead-acid batteries are among the most recycled products when collected properly.','Transition metals mining: cobalt (DR Congo), copper (Chile), nickel (Indonesia).'],
 [['Name 2 metals in a phone battery','Lithium and cobalt'],['Toxic metal in car batteries','Lead'],['Why recycle e-waste?','Recover metals, avoid toxic leaks, reduce mining']],
 [['Which is a danger of dumping e-waste in landfill?',['It creates oxygen','Heavy metals leak into groundwater','It cools the soil','Metals turn into plastic'],1,'Lead, mercury, cadmium leach out.'],['Lithium mining is controversial mainly because it…',['uses huge amounts of water','creates gold','is too cold','needs no energy'],0,'Brine extraction drains water in dry areas.']],
 {q:'E-waste is when you waste your time on emails, right?',k:['electronic','metal','toxic','recycl','lead','mercury','landfill','battery','mining']});
add('chem','The periodic table','c-props','Properties of metals & non-metals',[
 ['The great divide','A staircase line splits metals (left, blue) from non-metals (right, green). Metalloids sit on the border.',{type:'ptable',mode:'metals'}],
 ['Metals','Shiny, conduct heat and electricity, malleable (hammer into sheets), ductile (pull into wires), high melting points. Oxides are basic.',{type:'tiles',items:[{k:'Shiny',t:'Lustrous',d:'Reflect light when polished.',c:'#6aa9ff'},{k:'Conduct',t:'Electricity & heat',d:'Free (delocalised) electrons carry charge.',c:'#ffd84f'},{k:'Bend',t:'Malleable & ductile',d:'Layers of atoms slide without breaking.',c:'#FFB23F'},{k:'Base',t:'Basic oxides',d:'Metal oxides neutralise acids.',c:'#B48CFF'}]}],
 ['Non-metals','Dull, brittle when solid, poor conductors (insulators), lower melting points. Oxides are acidic.',{type:'tiles',items:[{k:'Dull',t:'No shine',d:'Sulfur, carbon (except graphite’s sheen).',c:'#95FF50'},{k:'Insulate',t:'Poor conductors',d:'Except graphite, which conducts!',c:'#3ee0b5'},{k:'Snap',t:'Brittle',d:'Solid non-metals shatter.',c:'#ff7a9c'},{k:'Acid',t:'Acidic oxides',d:'CO₂, SO₂ make acidic solutions (acid rain).',c:'#ff6b4a'}]}]],
 ['Physical properties: what you can observe without changing the substance (shine, melting point).','Chemical properties: how it reacts (with oxygen, water, acid).','Exceptions: mercury is a liquid metal; graphite is a conducting non-metal; diamond is extremely hard.','Metallic bonding: positive ions in a sea of delocalised electrons.'],
 [['Malleable means…','can be hammered into shape'],['Metal oxides are…','basic'],['A non-metal that conducts','graphite (carbon)']],
 [['Which is a property of most non-metals?',['ductile','good conductor','brittle when solid','shiny'],2,'Solid non-metals shatter.'],['Why do metals conduct electricity?',['They are hard','Delocalised electrons move','They are shiny','They have high mass'],1,'Free electrons carry current.']],
 {q:'Metals conduct electricity because they’re like orchestra conductors waving a stick?',k:['electron','free','delocalised','move','charge','current']});
add('chem','Reactions','c-equations','Word & chemical equations',[
 ['Metal + oxygen → metal oxide','Magnesium burns with a blinding white flame. Atoms don’t vanish: they rearrange.',{type:'react',rx:'mgo',sym:false,list:['mgo','fe']}],
 ['Metal + water → hydroxide + hydrogen','Reactive metals like sodium fizz on water, producing an alkaline solution.',{type:'react',rx:'naw',sym:false,list:['liw','naw','caw']}],
 ['Metal + acid → salt + hydrogen','Hydrogen gas gives a squeaky pop with a lit splint.',{type:'react',rx:'znh',sym:false,list:['znh','mgh']}],
 ['Balance the atoms','Switch to symbols: count every atom on both sides. Change the big numbers in front, never the small ones.',{type:'react',rx:'naw',sym:true,list:['mgo','naw','znh','ch4']},'2Na + 2H₂O → 2NaOH + H₂']],
 ['State symbols: (s) solid, (l) liquid, (g) gas, (aq) dissolved in water.','Diatomic elements: H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂.','Acid → salt name: hydrochloric → chloride, sulfuric → sulfate, nitric → nitrate.','Law of conservation of mass: total mass before = total mass after.'],
 [['Metal + acid gives…','salt + hydrogen'],['Test for hydrogen','Squeaky pop with a lit splint'],['Balance Mg + O₂ → MgO','2Mg + O₂ → 2MgO']],
 [['Zinc + sulfuric acid →',['zinc sulfate + water','zinc sulfate + hydrogen','zinc oxide + hydrogen','zinc chloride + hydrogen'],1,'Metal + acid → salt + hydrogen; sulfuric → sulfate.'],['How many O atoms in 2H₂O?',['1','2','4','3'],1,'2 molecules × 1 O each = 2.']],
 {q:'In a chemical equation, can I just change H₂O to H₂O₂ to make it balance? Easy!',k:['big number','coefficient','in front','change the substance','formula','atoms','conserv']});
add('chem','Reactions','c-energy','Exothermic & endothermic reactions',[
 ['Exothermic: gives out heat','Products end lower in energy than reactants. The difference warms the surroundings.',{type:'profile',kind:'exo',ea:50,dh:55}],
 ['Endothermic: takes in heat','Products end higher. Energy is pulled from the surroundings, so they cool down.',{type:'profile',kind:'endo',ea:70,dh:40}],
 ['Combustion of fossil fuels','Burning methane is very exothermic: it heats homes, but releases CO₂ that warms the planet.',{type:'react',rx:'ch4',sym:true,list:['ch4']},'CH₄ + 2O₂ → CO₂ + 2H₂O']],
 ['Activation energy: the minimum energy to start a reaction (why a match needs striking).','Exothermic examples: combustion, respiration, neutralisation, hand warmers.','Endothermic examples: photosynthesis, thermal decomposition, sports ice packs, citric acid + baking soda.','Incomplete combustion (little oxygen) makes toxic carbon monoxide and soot.','Fossil fuels also release SO₂ → acid rain, and particulates → smog.'],
 [['Temperature rises → reaction is…','exothermic'],['Photosynthesis is…','endothermic'],['Products of complete combustion of methane','carbon dioxide + water']],
 [['An instant ice pack works because the reaction is…',['exothermic','endothermic','combustion','neutral'],1,'It absorbs heat from your skin.'],['Main environmental problem of burning fossil fuels?',['makes oxygen','releases CO₂ (global warming)','cools the Earth','creates water shortages only'],1,'CO₂ is a greenhouse gas.']],
 {q:'Endothermic means the reaction ends with a thermos flask?',k:['absorb','take in','cold','cool','surroundings','energy in','heat in']});
add('chem','The periodic table','c-uses','Uses of common elements',[
 ['Elements in your day','Tap each tile: why is this element chosen for this job?',{type:'tiles',items:[{k:'Cu',t:'Copper',d:'Wires: great conductor and ductile.',c:'#e08a5a'},{k:'Al',t:'Aluminium',d:'Planes, cans: light, doesn’t corrode.',c:'#c9d6e0'},{k:'Fe',t:'Iron',d:'Steel buildings & bridges: strong and cheap.',c:'#d9803f'},{k:'Au',t:'Gold',d:'Jewellery, electronics: never tarnishes.',c:'#ffd84f'},{k:'He',t:'Helium',d:'Balloons, MRI cooling: light and unreactive.',c:'#B48CFF'},{k:'Cl',t:'Chlorine',d:'Kills bacteria in pools and drinking water.',c:'#3ee07a'},{k:'C',t:'Carbon',d:'Diamond drills, graphite pencils and lubricants.',c:'#8f8fa0'},{k:'Si',t:'Silicon',d:'Computer chips and solar cells: a semiconductor.',c:'#c8b45a'}]}],
 ['Gases at work','Oxygen keeps patients breathing; neon glows red in signs; argon protects welds and fills light bulbs.',{type:'tiles',items:[{k:'O',t:'Oxygen',d:'Hospitals, welding torches, rocket fuel.',c:'#ff5a4f'},{k:'Ne',t:'Neon',d:'Glowing advertising signs.',c:'#ff7a9c'},{k:'Ar',t:'Argon',d:'Inert shield for welding and bulbs.',c:'#B48CFF'},{k:'N',t:'Nitrogen',d:'Fertilisers; liquid N₂ freezes food.',c:'#5b8cff'}]}]],
 ['Choose a material by matching properties to the job: conductivity, density, strength, reactivity, cost.','Alloys improve metals: steel (iron + carbon), brass (copper + zinc), bronze (copper + tin).','Fluorine in toothpaste (as fluoride) strengthens enamel; iodine as antiseptic.'],
 [['Why copper for wiring?','Excellent conductor + ductile'],['Why helium in balloons?','Lighter than air and unreactive'],['Element in computer chips','Silicon']],
 [['Aluminium is used for aircraft because it is…',['heavy and reactive','light and corrosion-resistant','magnetic','a non-metal'],1,'Low density, protective oxide layer.'],['Which gas is used to disinfect swimming pools?',['neon','chlorine','helium','argon'],1,'Chlorine kills microbes.']],
 {q:'Is gold used in phones because phones want to look fancy?',k:['conduct','corrode','tarnish','unreactive','reliable','electr']});
add('chem','The periodic table','c-trends','Periodic trends',[
 ['Atomic radius','Atoms get bigger down a group (more shells) and smaller across a period (more protons pull harder).',{type:'ptable',mode:'trend',trend:'radius'}],
 ['Ionisation energy','Energy to remove the outer electron. Rises across a period, falls down a group (electron further away, more shielding).',{type:'ptable',mode:'trend',trend:'ie'}],
 ['Electronegativity','How strongly an atom pulls shared electrons. Highest at fluorine (top right).',{type:'ptable',mode:'trend',trend:'en'}],
 ['Reactivity','Metals: more reactive DOWN (lose electrons easily). Non-metals: more reactive UP (gain electrons easily).',{type:'ptable',mode:'trend',trend:'react'}]],
 ['Electron affinity: energy released when an atom gains an electron. Generally more negative (bigger) across a period, halogens highest.','Shielding: inner electrons block the nucleus’s pull on outer electrons.','Nuclear charge increases across a period with the same number of shells → stronger pull → smaller radius.','Noble gases: very high ionisation energy, no electronegativity value usually listed.'],
 [['Largest atoms are found…','bottom left'],['Most electronegative element','Fluorine'],['Ionisation energy down a group','decreases']],
 [['Why is potassium more reactive than sodium?',['smaller atom','outer electron further from nucleus','more protons in shell','it’s a gas'],1,'Weaker attraction → easier to lose.'],['Across period 3, atomic radius…',['increases','decreases','stays same','doubles'],1,'More protons pull the same shells tighter.']],
 {q:'Atoms get bigger down the table because they eat more as they go down?',k:['shell','proton','pull','nucleus','attraction','shielding','energy level']});
add('chem','Atoms','c-isotopes','Isotopes & their uses',[
 ['Same element, different mass','Isotopes have the same protons but a different number of neutrons. Slide the neutrons!',{type:'atom',p:6,n:6},'mass number = p + n'],
 ['Carbon-12 vs carbon-14','Same chemistry (same electrons), different mass. Carbon-14 is radioactive.',{type:'atom',p:6,n:8}],
 ['Isotopes at work','Tap the tiles for uses in energy and ecology.',{type:'tiles',items:[{k:'U-235',t:'Nuclear power',d:'Splits (fission) to release huge energy, no CO₂ while running.',c:'#95FF50'},{k:'C-14',t:'Carbon dating',d:'Ages fossils and wood up to ~50,000 years.',c:'#FFB23F'},{k:'H-2/3',t:'Fusion fuel',d:'Deuterium & tritium: future fusion reactors.',c:'#5bb8ff'},{k:'N-15',t:'Ecology tracer',d:'Tracks how nitrogen moves through food webs and soil.',c:'#3ee0b5'},{k:'O-18',t:'Climate records',d:'Ratios in ice cores reveal past temperatures.',c:'#cfe8ff'},{k:'Co-60',t:'Medicine',d:'Gamma rays kill cancer cells and sterilise equipment.',c:'#ff7a9c'}]}]],
 ['Relative atomic mass is an average of isotopes weighted by abundance: chlorine = (75×35 + 25×37)/100 = 35.5.','Notation: mass number on top-left, atomic number bottom-left: ¹⁴₆C.','Radioactive isotopes decay with a fixed half-life.','Nuclear waste stays radioactive for thousands of years: storage is an ecological challenge.'],
 [['Isotopes differ in number of…','neutrons'],['Protons + neutrons =','mass number'],['Use of carbon-14','Dating ancient remains']],
 [['Chlorine-35 and chlorine-37 have different numbers of…',['protons','electrons','neutrons','shells'],2,'35 − 17 = 18 vs 37 − 17 = 20.'],['Why do isotopes react the same way?',['same mass','same number of electrons','same neutrons','they don’t'],1,'Chemistry depends on electrons.']],
 {q:'Isotopes are… tiny ice cubes from the top of a mountain? Ice-o-topes?',k:['neutron','same element','proton','mass','different']});
add('chem','Reactions','c-reactivity','Reactivity series of metals',[
 ['The league table of metals','From potassium (wild) to gold (lazy). Higher metals lose electrons more easily.',{type:'ladder',a:'Fe',b:'Cu'}],
 ['Displacement','A more reactive metal kicks a less reactive one out of its compound. Iron in copper sulfate → copper appears.',{type:'ladder',a:'Zn',b:'Cu'}],
 ['No swap upward','Copper can’t displace iron: it’s lower in the series.',{type:'ladder',a:'Cu',b:'Fe'}],
 ['Why it matters','Metals below carbon are extracted by heating with carbon. Above carbon? Electrolysis (expensive).',{type:'ladder',a:'Mg',b:'Fe'}]],
 ['Memory trick: “Please Send Cats, Monkeys And Cute Zebras Into Safe Lovely Happy Cages, Securing Golden” (K Na Ca Mg Al C Zn Fe Sn Pb H Cu Ag Au).','Real life: galvanising (zinc protects iron sacrificially), thermite welding railway tracks (Al + Fe₂O₃).','Metals above hydrogen react with dilute acids; below hydrogen (Cu, Ag, Au) don’t.','Gold is found as the pure metal because it’s so unreactive.'],
 [['Most reactive common metal','Potassium'],['Fe + CuSO₄ →','FeSO₄ + Cu'],['Extracted by electrolysis','Metals above carbon (e.g. Al)']],
 [['Will copper react with zinc sulfate?',['Yes','No','Only if heated','Explodes'],1,'Copper is below zinc.'],['Iron is extracted using carbon because iron is…',['above carbon','below carbon','a non-metal','unreactive with oxygen'],1,'Carbon is more reactive, so it can take the oxygen.']],
 {q:'Gold is the most reactive because it’s the most expensive, right?',k:['least reactive','unreactive','bottom','lose electrons','doesn’t react','displace']});

/* ================= PHYSICS ================= */
add('phys','Energy','p-forms','Forms of energy & conservation',[
 ['Energy lives in stores','Kinetic, gravitational, elastic, thermal, chemical, nuclear, magnetic, electrostatic. Tap them.',{type:'tiles',items:[{k:'KE',t:'Kinetic',d:'Anything moving: ½mv².',c:'#FFB23F'},{k:'GPE',t:'Gravitational',d:'Raised objects: mgh.',c:'#5bb8ff'},{k:'Chem',t:'Chemical',d:'Food, fuel, batteries.',c:'#95FF50'},{k:'Heat',t:'Thermal',d:'Hot objects: particles move faster.',c:'#ff6b4a'},{k:'Elastic',t:'Elastic',d:'Stretched or squashed springs.',c:'#ff9ccf'},{k:'Nuclear',t:'Nuclear',d:'Inside atomic nuclei.',c:'#B48CFF'}]}],
 ['Energy is never destroyed','On the coaster, GPE turns into KE and back. Friction moves some into thermal, but the total stays constant.',{type:'energy',mode:'coaster',fric:4}],
 ['Where we get it','Fossil fuels, nuclear, sun, wind, water: each source has environmental costs.',{type:'power',src:'coal'}]],
 ['Law of conservation of energy: energy cannot be created or destroyed, only transferred between stores.','Ways energy is transferred: mechanically (forces), electrically, by heating, by radiation (light, sound).','Unit: joule (J). 1 kJ = 1000 J.','GPE = mgh (g ≈ 9.8 N/kg). KE = ½mv².'],
 [['Energy in a stretched bow','Elastic potential'],['Energy can’t be…','created or destroyed'],['Energy in food','Chemical']],
 [['A ball falls. Its GPE turns mostly into…',['chemical','kinetic','nuclear','elastic'],1,'It speeds up.'],['A 2 kg book on a 1.5 m shelf (g = 10). GPE?',['3 J','30 J','15 J','20 J'],1,'mgh = 2 × 10 × 1.5 = 30 J.']],
 {q:'If energy is never destroyed, why does my phone battery die? Checkmate scientists.',k:['transfer','heat','thermal','stores','spread','dissipat','changed']});
add('phys','Energy','p-transfer','Energy transfer & efficiency',[
 ['Useful vs wasted','Every device turns input energy into useful output plus wasted energy (usually heat).',{type:'energy',mode:'sankey',dev:'bulb'}],
 ['Efficiency','How much of the input becomes useful. LEDs beat filament bulbs by miles.',{type:'energy',mode:'sankey',dev:'led'},'efficiency = useful ÷ total × 100%'],
 ['Wasted energy and the planet','Less efficient → more fuel burned for the same job → more CO₂. Insulation and efficient devices cut emissions.',{type:'energy',mode:'sankey',dev:'car'}]],
 ['Sankey diagrams: arrow width = amount of energy.','No device is 100% efficient (except electric heaters, where heat IS the useful output).','Reduce waste: lubrication (less friction), insulation (less heat loss), streamlining.','Power = energy ÷ time (watts).'],
 [['Efficiency formula','useful output ÷ total input × 100%'],['Most common wasted energy','Thermal (heat)'],['Arrow width in Sankey shows','amount of energy']],
 [['A motor uses 200 J and gives 150 J of kinetic energy. Efficiency?',['50%','75%','150%','25%'],1,'150 ÷ 200 = 0.75.'],['Why do LEDs save money?',['more heat wasted','more light per joule','they’re bigger','they use gas'],1,'Higher efficiency.']],
 {q:'Is efficiency when you do your homework really fast in the car?',k:['useful','wasted','input','output','percent','ratio','divided']});
add('phys','Energy','p-generate','Generating electricity',[
 ['The power-station chain','Fuel heats water → steam spins a turbine → the generator turns motion into electricity.',{type:'power',src:'coal'}],
 ['Same idea, different push','Wind, hydro and nuclear just spin the turbine a different way. Solar cells skip the turbine.',{type:'power',src:'wind'}],
 ['Each has a footprint','Fossil fuels release CO₂; nuclear leaves long-lived waste; hydro floods valleys; wind and solar depend on weather.',{type:'power',src:'nuclear'}]],
 ['Generator: a coil spinning in a magnetic field induces a current (electromagnetic induction).','Transformers step up voltage for the National Grid to reduce energy losses, then step it down for homes.','Energy transformation in coal plant: chemical → thermal → kinetic → electrical.','Typical efficiency: coal ~35%, gas combined-cycle ~55%.'],
 [['What spins the generator in most power stations?','A turbine pushed by steam'],['Solar cell transformation','light → electrical'],['Why step up voltage?','Less energy lost in cables']],
 [['Energy chain in a hydro dam',['chemical → electrical','gravitational → kinetic → electrical','nuclear → thermal','light → electrical'],1,'Falling water spins the turbine.'],['Which has lowest lifecycle CO₂?',['coal','gas','wind','oil'],2,'≈11 g/kWh vs 820 for coal.']],
 {q:'Electricity is made in a factory where tiny lightning bolts are bottled?',k:['turbine','generator','magnet','coil','spin','steam']});
add('phys','Energy','p-renew','Renewable vs non-renewable',[
 ['Will it run out?','Renewable sources are replenished naturally (sun, wind, water). Non-renewable ones are finite (coal, oil, gas, uranium).',{type:'power',src:'solar'}],
 ['Build an energy mix','Drag the sliders: watch the city’s sky and the CO₂ figure change.',{type:'mix',coal:5,gas:3,nuclear:1,wind:1,hydro:0,solar:0}],
 ['The trade-off','Renewables cut CO₂ but vary with weather; storage and a mix of sources keep the lights on.',{type:'mix',coal:0,gas:2,nuclear:2,wind:4,hydro:2,solar:3}]],
 ['Human impacts of non-renewables: global warming, acid rain, oil spills, mining damage.','Renewables also have impacts: land use, bird strikes, dams displacing communities, mining for panel/battery metals.','Reliability: fossil fuels and nuclear give steady “baseload”; wind and solar need storage (batteries, pumped hydro).','Figures shown are IPCC median lifecycle emissions in g CO₂ per kWh.'],
 [['Name 3 renewables','Solar, wind, hydro (also tidal, geothermal, biomass)'],['Is nuclear renewable?','No: uranium is finite (but it is low-carbon)'],['Main drawback of solar','Only works in daylight / weather-dependent']],
 [['Which is non-renewable?',['tidal','geothermal','natural gas','wind'],2,'Fossil fuel: finite.'],['Why can’t a country run on solar alone without storage?',['too expensive','no power at night','it makes CO₂','panels melt'],1,'Output varies with daylight.']],
 {q:'Renewable energy is when you renew your library book of energy?',k:['run out','replenish','natural','sun','wind','finite','again']});
add('phys','Waves','p-waves','Introduction to waves',[
 ['Waves carry energy, not stuff','Watch the white dot: it only bobs up and down while the wave moves along.',{type:'wave',A:1.5,lam:3,f:1,lon:false}],
 ['Transverse waves','Vibrations are at right angles to the direction of travel: light, water ripples, guitar strings.',{type:'wave',A:2,lam:2.5,f:1,lon:false}],
 ['Longitudinal waves','Vibrations are along the direction of travel: sound. Look for compressions and rarefactions.',{type:'wave',A:2,lam:3,f:1,lon:true}]],
 ['Amplitude: maximum displacement from rest. Bigger amplitude = more energy (louder sound, brighter light).','Wavelength λ: distance between two neighbouring crests.','Frequency f: waves per second, in hertz (Hz). Period T = 1/f.','Mechanical waves need a medium; electromagnetic waves can cross a vacuum.'],
 [['Sound is a … wave','longitudinal'],['Unit of frequency','hertz (Hz)'],['Distance crest to crest','wavelength']],
 [['Which is a transverse wave?',['sound','light','ultrasound','a compression in a spring'],1,'EM waves are transverse.'],['Turning up the volume increases the…',['frequency','wavelength','amplitude','speed'],2,'More energy, bigger vibrations.']],
 {q:'When a wave goes past, does the water travel all the way across the ocean with it?',k:['energy','not matter','up and down','vibrat','oscillat','stays','particles']});
add('phys','Waves','p-waveeq','The wave equation',[
 ['Speed = frequency × wavelength','f waves pass each second, each λ long. So the wave travels f × λ metres per second.',{type:'wave',A:1.2,lam:2,f:2,lon:false},'v = f λ'],
 ['Change one, see the others','For a fixed speed (same medium), higher frequency means shorter wavelength.',{type:'wave',A:1.2,lam:4,f:1,lon:false}],
 ['Rearrange it','f = v ÷ λ and λ = v ÷ f. Units: m/s, Hz, m.',{type:'wave',A:1.5,lam:1.5,f:3,lon:false},'λ = v / f']],
 ['Speed of sound in air ≈ 340 m/s; in water ≈ 1500 m/s.','Speed of light (all EM waves) in a vacuum = 3 × 10⁸ m/s.','Period T = 1 ÷ f. A 50 Hz wave has T = 0.02 s.','Watch units: convert cm → m and kHz → Hz first.'],
 [['Wave equation','v = f × λ'],['f = 10 Hz, λ = 3 m → v','30 m/s'],['Sound at 340 m/s, f = 170 Hz → λ','2 m']],
 [['A wave has f = 5 Hz and λ = 0.4 m. Speed?',['2 m/s','12.5 m/s','5.4 m/s','20 m/s'],0,'5 × 0.4 = 2.'],['Radio wave at 3 × 10⁸ m/s with f = 1 × 10⁸ Hz. λ?',['3 m','0.3 m','30 m','1 m'],0,'3×10⁸ ÷ 1×10⁸ = 3 m.']],
 {q:'v = fλ… is the λ there because the wave looks like a tiny tent?',k:['wavelength','frequency','speed','multiply','×','metres']});
add('phys','Waves','p-phenom','Reflection, refraction, diffraction & interference',[
 ['Reflection','Waves bounce off surfaces. Angle in equals angle out, measured from the normal.',{type:'phen',mode:'reflect',ang:40},'i = r'],
 ['Refraction','Waves change speed entering a new material, so they bend. Into denser glass: slower, towards the normal.',{type:'phen',mode:'refract',ang:45,n:1.5}],
 ['Diffraction','Waves spread through gaps and around edges. Most spreading when the gap ≈ wavelength.',{type:'phen',mode:'diffract',gap:4,lam:5}],
 ['Interference','Two waves overlap: crest + crest = bigger (constructive), crest + trough = cancel (destructive).',{type:'phen',mode:'interfere',sep:8,lam:4}]],
 ['Refraction explains a straw looking bent in water, lenses, and rainbows (with dispersion).','Total internal reflection (from glass to air past the critical angle) makes fibre optics work.','Diffraction is why you hear people around corners (sound λ ~ 1 m) but can’t see them (light λ ~ 0.0005 mm).','Noise-cancelling headphones use destructive interference.'],
 [['Law of reflection','angle of incidence = angle of reflection'],['Why does light bend in water?','It changes speed'],['Max diffraction when…','gap ≈ wavelength']],
 [['Light enters glass from air. It…',['speeds up, bends away from normal','slows down, bends towards normal','doesn’t bend','reflects only'],1,'Denser medium → slower → towards normal.'],['Noise-cancelling headphones rely on…',['reflection','refraction','destructive interference','diffraction'],2,'Anti-noise cancels the sound.']],
 {q:'Refraction is when light gets angry and breaks into fractions?',k:['speed','bend','slow','medium','change direction','denser']});
add('phys','Waves','p-em','The electromagnetic spectrum',[
 ['One family, seven members','Radio, microwave, infrared, visible, ultraviolet, X-ray, gamma. All travel at the speed of light.',{type:'spectrum',lg:-6.4}],
 ['Shorter wave, more energy','Slide towards gamma: wavelength shrinks, frequency and danger rise.',{type:'spectrum',lg:-11.5}],
 ['Uses and dangers','Each band has jobs: radio for broadcasting, infrared for remotes, X-rays for bones. UV, X-ray and gamma are ionising.',{type:'spectrum',lg:0}]],
 ['Order (long → short λ): Radio, Microwaves, Infrared, Visible, Ultraviolet, X-rays, Gamma. Mnemonic: “Rich Men In Vegas Use eXpensive Gadgets”.','Visible light: red (~700 nm) to violet (~400 nm).','All EM waves are transverse and can travel through a vacuum.','Ionising radiation can knock electrons off atoms and damage DNA → cancer risk.'],
 [['Speed of all EM waves in a vacuum','3 × 10⁸ m/s'],['Highest-energy EM wave','Gamma rays'],['Used in TV remotes','Infrared']],
 [['Which has the longest wavelength?',['X-ray','visible','radio','UV'],2,'Radio waves can be metres to kilometres.'],['Why are X-rays dangerous?',['they are hot','they are ionising','they are slow','they are loud'],1,'They can damage DNA.']],
 {q:'Are microwaves just very small waves you wave with your pinky?',k:['electromagnetic','wavelength','radiation','spectrum','light','frequency']});

/* ================= BIOLOGY ================= */
add('bio','Cells','b-scope','The microscope',[
 ['Seeing the invisible','Switch objective lenses to zoom from onion cells to bacteria.',{type:'scope',mag:40,focus:50}],
 ['Magnification','Image size ÷ actual size. Total magnification = eyepiece × objective.',{type:'scope',mag:400,focus:50},'M = image ÷ actual'],
 ['Microbes and health','At ×1000 bacteria appear: some cause disease, which is why hygiene and clean water matter.',{type:'scope',mag:1000,focus:50}]],
 ['Units: 1 mm = 1000 µm. Convert to the same unit before dividing.','Resolution: ability to tell two close points apart. Electron microscopes have far better resolution than light microscopes.','Preparing a slide: thin sample, stain (iodine, methylene blue), coverslip at an angle to avoid air bubbles.','Microscopes revealed microorganisms in water, leading to hand-washing and sanitation.'],
 [['Eyepiece ×10, objective ×40 → total','×400'],['Magnification formula','image size ÷ actual size'],['1 mm = ? µm','1000 µm']],
 [['A cell image is 5 mm; actual 50 µm. Magnification?',['×10','×100','×1000','×250'],1,'5 mm = 5000 µm; 5000 ÷ 50 = 100.'],['Which shows more detail of a virus?',['light microscope','electron microscope','magnifying glass','telescope'],1,'Higher resolution.']],
 {q:'A microscope is a tiny telescope for looking at tiny stars?',k:['magnif','lens','zoom','small','cells','bacteria','enlarge']});
add('bio','Cells','b-cells','Prokaryotic & eukaryotic cells',[
 ['Animal cell','Nucleus, cytoplasm, membrane, mitochondria, ribosomes. Tap a part.',{type:'cell',kind:'animal'}],
 ['Plant cell','Everything an animal cell has, PLUS a cell wall, chloroplasts and a permanent vacuole.',{type:'cell',kind:'plant'}],
 ['Bacteria: prokaryotes','No nucleus! DNA floats in a loop, with extra rings called plasmids. Much smaller.',{type:'cell',kind:'bact'}]],
 ['Eukaryotic = has a nucleus (animals, plants, fungi). Prokaryotic = no nucleus (bacteria).','Mitochondria: aerobic respiration. Ribosomes: protein synthesis.','Plant cell walls are made of cellulose; bacterial walls are not.','Specialised cells: red blood cells (no nucleus, lots of haemoglobin), root hair cells (large surface), sperm (tail, many mitochondria).'],
 [['3 parts plant cells have but animal cells don’t','cell wall, chloroplasts, permanent vacuole'],['Prokaryote DNA is found…','free in cytoplasm (loop + plasmids)'],['Where does respiration happen?','Mitochondria']],
 [['Which structure is found in bacteria but not animal cells?',['nucleus','plasmid','mitochondria','cell membrane'],1,'Plasmids are small DNA rings.'],['Photosynthesis happens in…',['mitochondria','ribosomes','chloroplasts','vacuole'],2,'Chlorophyll absorbs light.']],
 {q:'So a nucleus is like the cell’s belly button, right?',k:['dna','control','genetic','instructions','brain','information','chromosome']});
add('bio','Genetics','b-gmo','GMOs in agriculture',[
 ['Cut, copy, paste genes','Enzymes cut a useful gene from one organism and put it into another using a vector.',{type:'gm'}],
 ['Why farmers use GM crops','Pest resistance, drought tolerance, higher yield, extra vitamins (Golden Rice).',{type:'tiles',items:[{k:'Bt',t:'Pest resistant',d:'Plants make a toxin only harmful to certain insects.',c:'#95FF50'},{k:'Dry',t:'Drought tolerant',d:'Survive with less water.',c:'#FFB23F'},{k:'Vit A',t:'Golden Rice',d:'Extra beta-carotene to fight vitamin A deficiency.',c:'#ffd84f'},{k:'Yield',t:'More food',d:'Fewer losses, more crop per hectare.',c:'#3ee0b5'}]}],
 ['The debate','Concerns: cross-pollination with wild plants, reduced biodiversity, farmer dependence on seed companies, long-term effects.',{type:'tiles',items:[{k:'Mono',t:'Monoculture',d:'Fields of one GM crop reduce biodiversity.',c:'#ff6b6b'},{k:'Spread',t:'Gene flow',d:'Genes may spread to wild relatives.',c:'#ff9ccf'},{k:'Seeds',t:'Corporate control',d:'Patented seeds can raise costs for small farmers.',c:'#B48CFF'},{k:'Sprays',t:'Herbicide use',d:'Herbicide-tolerant crops can encourage heavy spraying.',c:'#ff6b4a'}]}]],
 ['Genetic engineering also makes insulin in bacteria for people with diabetes.','Intensive farming uses GM crops, fertilisers and pesticides to maximise yield on less land.','Selective breeding is slower (many generations) and only mixes genes within a species; GM can move genes between species.'],
 [['What is a GMO?','An organism with its DNA altered by adding a gene from another organism'],['One benefit of GM crops','Pest resistance / higher yield / more nutrients'],['One concern','Lower biodiversity / gene spread / seed costs']],
 [['What carries the new gene into the cell?',['a vector (plasmid or virus)','a ribosome','a chloroplast','a fertiliser'],0,'Vectors deliver DNA.'],['Golden Rice was engineered to provide…',['protein','vitamin A','iron only','sugar'],1,'Beta-carotene → vitamin A.']],
 {q:'GMO stands for Giant Monster Organism, like a tomato with teeth?',k:['genetically','modified','gene','dna','insert','another organism']});
add('bio','Health','b-pathogens','Pathogens & global disease',[
 ['Four kinds of pathogen','Bacteria, viruses, protists and fungi (plus parasites like worms). Tap each disease.',{type:'tiles',items:[{k:'Malaria',t:'Protist (Plasmodium)',d:'Spread by mosquitoes. Fever, can be fatal. Nets and repellent help.',c:'#ff6b6b'},{k:'Flu',t:'Virus (influenza)',d:'Spread in droplets from coughs. Mutates fast: new vaccine each year.',c:'#5bb8ff'},{k:'Food poisoning',t:'Bacteria (Salmonella)',d:'Undercooked food. Toxins cause vomiting.',c:'#FFB23F'},{k:'Tapeworm',t:'Parasite',d:'From undercooked infected meat; steals nutrients in the gut.',c:'#c9b37a'}]}],
 ['How diseases spread','Watch it jump between cities. Travel spreads it; vaccination and hygiene slow it.',{type:'spread',vax:0,hyg:20,travel:true}],
 ['Flatten the curve','Raise vaccination and hygiene: the red peak shrinks, so hospitals aren’t overwhelmed.',{type:'spread',vax:60,hyg:50,travel:true}]],
 ['Globalisation: air travel can carry a pathogen worldwide in a day; trade moves vectors like mosquitoes.','Herd immunity: when enough people are immune, the disease can’t find new hosts.','Antibiotics kill bacteria, NOT viruses. Overuse breeds resistant bacteria.','Public health systems: surveillance, vaccines, clean water, sanitation.'],
 [['Malaria is caused by a…','protist, spread by mosquitoes'],['Why don’t antibiotics cure flu?','Flu is a virus'],['Herd immunity means…','enough people immune that spread stops']],
 [['Salmonella food poisoning is caused by…',['a virus','bacteria','a protist','a fungus'],1,'Salmonella is a bacterium.'],['Which best slows global spread of a new flu?',['antibiotics','vaccination + hygiene','more flights','warmer weather'],1,'Fewer susceptible hosts and less transmission.']],
 {q:'Pathogens are… germs that walk on paths? Path-o-gens?',k:['disease','microorganism','bacteria','virus','cause','infect','microbe']});
add('bio','Genetics','b-dna','DNA, RNA & Punnett squares',[
 ['The code of life','DNA is a double helix. Bases pair: A with T, C with G. The order of bases is the code.',{type:'dna'}],
 ['DNA → RNA','To use a gene, the cell copies it into single-stranded mRNA. RNA uses U instead of T.',{type:'dna',go:true}],
 ['Predicting inheritance','Each parent gives one allele. A Punnett square shows the chances for the offspring.',{type:'punnett',p1:'Pp',p2:'Pp'}],
 ['Dominant beats recessive','You only see the recessive trait (white) if you inherit two recessive alleles (pp).',{type:'punnett',p1:'Pp',p2:'pp'}]],
 ['Gene: a section of DNA coding for a protein. Allele: a version of a gene.','Homozygous: two same alleles (PP or pp). Heterozygous: different (Pp).','Genotype: the alleles; phenotype: the trait you see.','Pp × Pp → 3:1 ratio of dominant : recessive phenotype.','Genetic modification for sustainable agriculture changes specific genes, e.g. drought tolerance.'],
 [['A pairs with…','T (in DNA) or U (in RNA)'],['Genotype vs phenotype','alleles vs visible trait'],['Pp × Pp ratio','3 : 1']],
 [['Pp × pp. Chance of white (pp) offspring?',['25%','50%','75%','0%'],1,'Two of four boxes are pp.'],['Which is found in RNA but not DNA?',['adenine','thymine','uracil','guanine'],2,'U replaces T in RNA.']],
 {q:'DNA stands for Do Not Ask, which is why it’s so mysterious?',k:['deoxyribonucleic','genetic','code','bases','gene','instructions','helix']});
add('bio','Cells','b-mitosis','Cell cycle & mitosis',[
 ['The cell cycle','Cells grow (G1), copy DNA (S), check (G2), then divide (M = mitosis).',{type:'mitosis',s:0}],
 ['Mitosis step by step','Chromosomes condense, line up in the middle, get pulled apart, and two nuclei form.',{type:'mitosis',s:2}],
 ['Two identical cells','Mitosis is for growth and repair: daughter cells are genetically identical to the parent.',{type:'mitosis',s:5}]],
 ['Mnemonic: IPMAT: Interphase, Prophase, Metaphase, Anaphase, Telophase (then cytokinesis).','Checkpoints check DNA for damage before division.','Environmental toxins (e.g. some pesticides, heavy metals, smoke chemicals) can damage DNA and disrupt cell regulation.','Meiosis (not mitosis) makes sex cells with half the chromosomes.'],
 [['Purpose of mitosis','Growth and repair'],['Chromosomes line up in the middle in…','metaphase'],['Daughter cells are…','genetically identical']],
 [['In which phase are chromosomes pulled apart?',['prophase','metaphase','anaphase','telophase'],2,'Anaphase = apart.'],['DNA is copied during…',['prophase','interphase (S)','cytokinesis','telophase'],1,'S phase of interphase.']],
 {q:'Mitosis is a disease you get from mites, right?',k:['divide','division','identical','two cells','growth','repair','chromosome']});
add('bio','Health','b-cancer','Cancer',[
 ['Normal cells stop','Healthy cells stop dividing when crowded or told to.',{type:'tumour'}],
 ['Mutations break the brakes','Tap a cell to mutate it. It ignores the signals and divides out of control, forming a tumour.',{type:'tumour',auto:true}],
 ['What raises the risk','UV light, tobacco smoke, some chemicals, air pollution and radiation can damage DNA.',{type:'tiles',items:[{k:'UV',t:'Sunlight',d:'Damages skin cell DNA: wear sunscreen.',c:'#B48CFF'},{k:'Smoke',t:'Tobacco',d:'Carcinogens cause lung and mouth cancers.',c:'#8f8fa0'},{k:'Air',t:'Pollution',d:'Fine particles linked to lung cancer.',c:'#ff6b4a'},{k:'Chem',t:'Chemical exposure',d:'Asbestos, benzene, some pesticides.',c:'#FFB23F'}]}]],
 ['Benign tumours stay in one place; malignant tumours invade tissues and can spread (metastasis) through the blood.','Treatments: surgery, chemotherapy, radiotherapy (gamma rays!), immunotherapy.','Rising global cancer rates are linked to ageing populations, pollution and lifestyle.'],
 [['Cancer is…','uncontrolled cell division'],['Benign vs malignant','stays put vs spreads'],['A carcinogen is…','something that causes cancer']],
 [['What makes a tumour malignant?',['it is small','it spreads to other tissues','it is painless','it divides slowly'],1,'Malignant = invasive, can metastasise.'],['Which is a carcinogen?',['vitamin C','UV radiation','water','oxygen'],1,'UV damages DNA.']],
 {q:'Is cancer contagious, like a cold? Can I catch it from a high five?',k:['mutation','dna','uncontrolled','divide','not contagious','cells','tumour']});
add('bio','Ecology','b-ecology','Ecology, artificial selection & GMOs',[
 ['Humans as the selector','Breeders choose the biggest corn each generation. The whole population shifts.',{type:'eco',mode:'select'}],
 ['Intensive farming','Huge fields of one high-yield crop feed many people but remove habitats and diversity.',{type:'tiles',items:[{k:'Mono',t:'Monocultures',d:'One crop: easy to farm, poor for wildlife.',c:'#95FF50'},{k:'Hedges',t:'Habitat removal',d:'Hedgerows and forests cleared for space.',c:'#3ee0b5'},{k:'Fert.',t:'Fertilisers',d:'Runoff causes algal blooms in lakes.',c:'#5bb8ff'},{k:'Pest.',t:'Pesticides',d:'Kill pests, and bees and birds too.',c:'#ff6b6b'}]}],
 ['Disrupted ecosystems','Remove one species and food webs wobble; low genetic diversity makes crops vulnerable to a single disease.',{type:'eco',mode:'pp',hunt:2}]],
 ['Artificial selection (selective breeding): humans choose parents with desired traits over many generations: dogs, cows, wheat.','Problem: inbreeding reduces genetic diversity → whole crop can be wiped out (Irish potato famine).','Natural selection: the environment “chooses”; artificial: humans choose.'],
 [['Artificial selection means…','humans choose which organisms breed'],['Risk of low genetic diversity','one disease can wipe out a population'],['Monoculture','growing one crop only over a large area']],
 [['Modern bread wheat came from wild grasses through…',['natural selection only','artificial selection','mitosis','pollution'],1,'Farmers bred for bigger grains.'],['A downside of intensive farming is…',['more biodiversity','habitat loss','fewer crops','more hedgerows'],1,'Land cleared for crops.']],
 {q:'Artificial selection is when robots pick the team for PE?',k:['human','breed','choose','select','trait','generations']});
add('bio','Ecology','b-relations','Ecological relationships',[
 ['Predator and prey','Hare and lynx numbers rise and fall in linked waves.',{type:'eco',mode:'pp',hunt:0}],
 ['Kinds of relationships','Tap each: who benefits, who loses?',{type:'tiles',items:[{k:'+ / +',t:'Mutualism',d:'Both gain: bees & flowers, clownfish & anemones.',c:'#95FF50'},{k:'+ / −',t:'Parasitism',d:'One gains, host harmed: ticks, tapeworms.',c:'#ff6b6b'},{k:'+ / 0',t:'Commensalism',d:'One gains, other unaffected: barnacles on whales.',c:'#5bb8ff'},{k:'− / −',t:'Competition',d:'Both lose: fight for food, light, space.',c:'#FFB23F'},{k:'+ / −',t:'Predation',d:'Predator eats prey.',c:'#ff7a5c'}]}],
 ['Fragile balance','Hunting the predator lets prey explode, then crash. Human interference ripples through the web.',{type:'eco',mode:'pp',hunt:4}]],
 ['Interdependence: every species relies on others for food, pollination, shelter or seed dispersal.','Keystone species (wolves, sea otters, bees) have huge effects relative to their numbers.','Invasive species (e.g. cane toads in Australia) disrupt existing relationships.','Biodiversity loss weakens ecosystems’ ability to recover.'],
 [['Bees & flowers','mutualism'],['Predator numbers peak…','after prey numbers peak'],['A keystone species','one with a big effect on its ecosystem']],
 [['A tick feeding on a dog is…',['mutualism','commensalism','parasitism','competition'],2,'Tick gains, dog harmed.'],['If all lynx are hunted, hares will first…',['decrease','increase rapidly','stay the same','become predators'],1,'No predator → population boom (then crash from food shortage).']],
 {q:'Mutualism is when two animals both mute each other on social media?',k:['both benefit','both','help each other','benefit','together']});
add('bio','Ecology','b-energyflow','Energy transfer in food chains',[
 ['Energy flows up','Sunlight → producers → consumers. Energy particles drift up the chain.',{type:'food',mode:'chain',eff:10}],
 ['Only ~10% passes on','The rest is used for movement and heat, or lost in waste and uneaten parts.',{type:'food',mode:'chain',eff:10}],
 ['Eat lower, feed more','Fewer steps means less waste: plant-based food feeds more people per hectare than meat.',{type:'food',mode:'chain',eff:15}]],
 ['Producers make glucose by photosynthesis; consumers get energy by eating.','Losses: respiration (heat), movement, undigested food (faeces), parts not eaten (bones, roots).','Efficiency = energy passed on ÷ energy received × 100.','Unsustainable systems (e.g. grain-fed beef) waste much of the original energy.'],
 [['Typical energy passed on per level','≈10%'],['Where does most energy go?','Respiration (heat) and movement'],['Why are food chains short?','Too little energy left at the top']],
 [['Grass has 10,000 kJ. How much reaches a secondary consumer (10%)?',['1000 kJ','100 kJ','10 kJ','5000 kJ'],1,'10,000 → 1000 → 100.'],['Which is NOT a way energy is lost between levels?',['heat from respiration','faeces','photosynthesis','movement'],2,'Photosynthesis captures energy.']],
 {q:'If the fox eats the rabbit it gets ALL the rabbit’s energy, right? Full battery?',k:['10','lost','heat','respiration','movement','waste','not all']});
add('bio','Ecology','b-pyramids','Ecological pyramids',[
 ['Pyramid of numbers','Counts organisms. One oak feeds hundreds of caterpillars, so it can be an odd shape.',{type:'food',mode:'pyr',kind:'num'}],
 ['Pyramid of biomass','Total mass at each level: (almost) always a true pyramid.',{type:'food',mode:'pyr',kind:'bio'}],
 ['Pyramid of energy','Always a pyramid. Overconsumption at the top and habitat loss at the base make it top-heavy and unstable.',{type:'food',mode:'pyr',kind:'en'}]],
 ['Biomass = mass of living material (often dry mass).','Overfishing removes top predators; deforestation removes the producer base.','Draw bars to scale and centre them.'],
 [['Pyramid that can be upside-down','numbers'],['Pyramid that is always a pyramid','energy'],['Biomass means…','mass of living material']],
 [['A single tree supporting many insects gives an unusual pyramid of…',['energy','biomass','numbers','all of them'],2,'Count is small at the base.'],['Habitat loss mainly shrinks which level first?',['apex predators','producers (the base)','decomposers','none'],1,'Clearing land removes plants.']],
 {q:'An ecological pyramid is a pyramid built by eco-friendly Egyptians?',k:['level','trophic','biomass','energy','numbers','food chain']});
add('bio','Ecology','b-biomag','Bioaccumulation & biomagnification',[
 ['A little goes a long way','A toxin is barely detectable in the water…',{type:'food',mode:'mag',pol:3}],
 ['…but it piles up','Each predator eats many of the level below and stores the toxin in its fat. Concentration multiplies up the chain.',{type:'food',mode:'mag',pol:6}],
 ['Top predators pay','Ospreys and eagles once laid thin-shelled eggs from DDT. Tuna can carry mercury.',{type:'food',mode:'mag',pol:9}]],
 ['Bioaccumulation: build-up in ONE organism over its lifetime (not broken down or excreted).','Biomagnification: increasing concentration at each trophic level.','Persistent pollutants: DDT, PCBs, mercury, microplastics (with absorbed toxins).','DDT was banned in many countries after Rachel Carson’s “Silent Spring” (1962).'],
 [['Bioaccumulation','build-up in one organism over time'],['Biomagnification','concentration increases up the food chain'],['Why are top predators worst hit?','They eat many contaminated prey']],
 [['Which animal will have the highest mercury concentration?',['plankton','small fish','tuna','algae'],2,'Highest trophic level.'],['Toxins that biomagnify are usually…',['easily excreted','stored in fat, not broken down','gases','sugars'],1,'Persistent and fat-soluble.']],
 {q:'Biomagnification is when you look at biology through a magnifying glass?',k:['concentration','increase','food chain','level','predator','build','toxin']});
add('bio','Ecology','b-cycles','Carbon & nitrogen cycles',[
 ['The carbon cycle','Carbon moves between air, plants, animals, decomposers, oceans and fossil fuels.',{type:'cyc',kind:'carbon',hum:2}],
 ['Humans tip the balance','Burning fossil fuels releases ancient carbon faster than plants and oceans can absorb it.',{type:'cyc',kind:'carbon',hum:8}],
 ['The nitrogen cycle','Bacteria fix N₂ from air into nitrates; plants build proteins; decomposers return it.',{type:'cyc',kind:'nitrogen',hum:2}],
 ['Fertiliser runoff','Excess nitrates wash into lakes → algae bloom → oxygen crashes → fish die (eutrophication).',{type:'cyc',kind:'nitrogen',hum:8}]],
 ['Photosynthesis removes CO₂; respiration, combustion and decay add it.','Deforestation removes a carbon sink AND often releases carbon by burning.','Nitrogen-fixing bacteria live in root nodules of legumes (peas, beans, clover).','Nitrifying bacteria: ammonium → nitrites → nitrates. Denitrifying bacteria: nitrates → N₂ (waterlogged soils).','Ocean acidification: extra CO₂ dissolves → acidic water harms corals and shellfish.'],
 [['Process removing CO₂ from air','Photosynthesis'],['Bacteria that turn N₂ into nitrates','Nitrogen-fixing bacteria'],['Eutrophication is caused by…','fertiliser runoff → algal bloom']],
 [['Which ADDS carbon dioxide to the air?',['photosynthesis','combustion','dissolving in oceans','fossil fuel formation'],1,'Burning releases CO₂.'],['Why can’t plants use N₂ directly?',['it’s too heavy','the triple bond is too strong; they need nitrates','it’s toxic','it’s a liquid'],1,'Bacteria must fix it first.']],
 {q:'The carbon cycle is a bicycle made of carbon fibre? Very fast?',k:['photosynthesis','respiration','carbon dioxide','co2','combustion','decay','plants']});

/* fix: linear topic beat 3 uses standard-form plane */
L.find(t=>t.id==='m-linear').beats[2][2]={type:'plane',mode:'std',a:2,b:3,d:-6};
L.find(t=>t.id==='m-linear').beats[2][3]='2x + 3y − 6 = 0';
SR.TOPICS=L;SR.T_BY=Object.fromEntries(L.map(t=>[t.id,t]));
})();
