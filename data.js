const qaData = [
    {
        question: `1. What is surveying? Write its main objectives.`,
        answer: `
            <p>Surveying is the science and art of measuring distances, angles and heights to find the relative position of points on, above or below the surface of the earth.</p>

            <p><u><b>Main objectives:</b></u></p>
            <ol>
                <li>To find the relative position of points.</li>
                <li>To prepare a map or plan of an area.</li>
                <li>To measure area and volume.</li>
                <li>To find the height or level of points.</li>
                <li>To set out roads, buildings, mine boundaries and other works on the ground.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Measure - Position - Map / Plan
            </div>
        `
    },
    {
        question: `2. Explain the difference between plane surveying and geodetic surveying.`,
        answer: `
            <p><b><u>Plane Surveying</u></b><br>
            1. Earth is taken as flat.<br>
            2. Curvature of the earth is not considered.<br>
            3. It is done for a small area.<br>
            4. Accuracy is less.<br>
            5. It is used for roads, buildings and small engineering works.<br><br>

            <b><u>Geodetic Surveying</u></b><br>
            1. Earth is taken as curved.<br>
            2. Curvature of the earth is considered.<br>
            3. It is done for a large area.<br>
            4. Accuracy is very high.<br>
            5. It is used for national maps and fixing main control points.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Plane = Small area + Flat earth<br>
                Geodetic = Large area + Curved earth
            </div>
        `
    },
    {
        question: `3. Classify surveying on the basis of nature, purpose, and instruments.`,
        answer: `
            <p><b><u>1. On the basis of nature</u></b></p>
            <ol>
                <li><b>Land surveying:</b> Surveying done on land.</li>
                <li><b>Marine surveying:</b> Surveying done in sea, river or lake.</li>
                <li><b>Astronomical surveying:</b> Position is found by the sun and stars.</li>
            </ol>

            <p><b><u>2. On the basis of purpose</u></b></p>
            <ol>
                <li><b>Engineering surveying:</b> For road, building, dam and bridge.</li>
                <li><b>Topographical surveying:</b> For hill, river, forest and natural features.</li>
                <li><b>Cadastral surveying:</b> For land boundary and property.</li>
                <li><b>Mine surveying:</b> For surface and underground mine workings.</li>
                <li><b>Geological surveying:</b> For mineral deposits and rock layers.</li>
                <li><b>Military surveying:</b> For defence work.</li>
            </ol>

            <p><b><u>3. On the basis of instruments</u></b></p>
            <ol>
                <li><b>Chain surveying:</b> Chain and tape are used.</li>
                <li><b>Compass surveying:</b> Compass is used for direction.</li>
                <li><b>Plane table surveying:</b> Map is made in the field itself.</li>
                <li><b>Theodolite surveying:</b> Angles are measured accurately.</li>
                <li><b>Tacheometric surveying:</b> Distance and height are measured by instrument.</li>
                <li><b>Photogrammetric surveying:</b> Photos from aeroplane or drone are used.</li>
                <li><b>Modern surveying:</b> Total station and GPS are used.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Nature = Where, Purpose = Why, Instrument = With what
            </div>
        `
    },
    {
        question: `4. Explain the 2 basic principles of surveying: working from whole to part, and locating one point from another.`,
        answer: `
            <p><b><u>1. Working from whole to part</u></b><br>
            First, main control points are fixed for the whole area with high accuracy. Then small details are filled inside these points.<br>
            By this method, error does not increase and does not spread in the whole work.</p>

            <p><b><u>2. Locating one point from another</u></b><br>
            A new point is fixed by at least two measurements from two known fixed points.<br>
            For example, point C is fixed from points A and B by two distances, or by one distance and one angle.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Whole to Part = पहले बड़ा frame, फिर छोटी detail<br>
                New point = 2 known points से fix
            </div>
        `
    },
    {
        question: `5. What is mine surveying? How is it different from surface surveying?<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p>Mine surveying is the surveying done on the surface and below ground in a mine to prepare mine plans and sections. It shows shafts, galleries, workings, goaf and mine boundaries. It helps in safe and correct mining.</p>

            <p><b><u>Surface Surveying</u></b><br>
            1. It is done in an open area.<br>
            2. Natural light is available.<br>
            3. Space is more, so work is easy.<br>
            4. It is mainly done for maps, roads and buildings.<br>
            5. Error can be checked easily.<br><br>

            <b><u>Mine Surveying</u></b><br>
            1. It is done below ground also.<br>
            2. Artificial light is needed below ground.<br>
            3. Space is narrow, so work is difficult.<br>
            4. It is mainly done for mine plans, safety and correct direction of workings.<br>
            5. A small error can cause danger, so high accuracy is needed.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Surface = Open + Light + Easy<br>
                Mine = Underground + Dark + Narrow + Safety
            </div>
        `
    },
    {
        question: `6. How is a mine surveyor appointed? What are the qualifications and legal requirements for it?`,
        answer: `
            <p><b><u>Appointment:</u></b><br>
            At every mine, one or more surveyors are appointed in writing by the owner, agent or manager.<br>
            He is appointed for surveying, levelling and preparing plans and sections of the mine.<br>
            One surveyor cannot work in more than one mine, or in another work in the same mine, without the written permission of the Chief Inspector.</p>

            <p><u><b>Qualifications and legal requirements:</b></u></p>
            <ol>
                <li>He must hold a Surveyor's Certificate of Competency.</li>
                <li>For an opencast mine only, a certificate restricted to opencast mines can be accepted.</li>
                <li>For the certificate examination, age must be at least 20 years.</li>
                <li>He must pass senior secondary (12th) or equivalent.</li>
                <li>He must hold a valid first-aid certificate.</li>
                <li>He must be medically fit.</li>
                <li>He must have 2 years of surveying experience. It is 6 months if he has attended approved surveying classes.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Certificate + 20 years + 12th + First Aid + Experience
            </div>
        `
    },
    
        {
        question: `7. Write the duties and responsibilities of a mine surveyor.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><u><b>Duties and responsibilities:</b></u></p>
            <ol>
                <li>To make accurate surveys and levellings in the mine.</li>
                <li>To prepare plans, sections and tracings as directed by the manager and as required by law.</li>
                <li>To sign every plan and section and write the date with his signature.</li>
                <li>He is responsible for the accuracy of the plan signed by him.</li>
                <li>To keep all plans corrected and up to date.</li>
                <li>To give line, direction and gradient for galleries, shafts and boreholes.</li>
                <li>To maintain reference stations and the permanent bench-mark.</li>
                <li>To check survey instruments and keep them in good condition.</li>
                <li>To record in a bound paged book when workings come within about 120 metres of the mine boundary or of disused or waterlogged workings.</li>
                <li>To inform the manager in writing about any doubt in the accuracy of a plan or any other important survey matter.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Survey - Plan - Sign - Inform the manager
            </div>
        `
    },
    {
        question: `8. What are the general requirements of plans and sections? Explain with scale, North direction, legend, title, etc.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><u><b>General requirements:</b></u></p>
            <ol>
                <li><b>Title:</b> Name of the mine, name of the owner and purpose of the plan must be written.</li>
                <li><b>North direction:</b> True north must be shown. If magnetic meridian is shown, its date must also be written. It helps to find direction and bearing.</li>
                <li><b>Scale:</b> Scale bar must be at least 25 cm long and suitably divided. Generally, scale is 1000:1 or 2000:1, that is, 1 cm on the plan is equal to 10 m or 20 m on the ground.</li>
                <li><b>Legend:</b> Standard signs, symbols and colours must be used. Legend explains the meaning of these signs and symbols.</li>
                <li><b>Material:</b> Plan must be properly inked on durable paper, tracing cloth or polyester film and kept in good condition.</li>
                <li><b>Accuracy:</b> Plan must be accurate and reference stations must be shown in correct position.</li>
                <li><b>Bench-mark:</b> Permanent bench-mark and its height above Mean Sea Level must be shown.</li>
                <li><b>Statutory restrictions:</b> Restrictions on any working must be written on the plan with reference.</li>
                <li><b>Signature:</b> Surveyor must sign and date the plan. Manager countersigns it when it is brought up to date.</li>
                <li><b>Keeping of plan:</b> Plan must be kept in the mine office for inspection. It must not be removed without written approval of the Regional Inspector, unless a true copy is kept in the office.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Title - North - Scale - Legend - Sign
            </div>
        `
    },
    {
        question: `9. Write the names and uses of different types of plans maintained in a mine.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <ol>
                <li><b>Surface plan:</b> Shows road, railway, river, building, power line, shaft opening, opencast working and other surface features. It is used for surface layout and protection of surface features.</li>
                <li><b>Underground plan:</b> Shows galleries, workings, goaf, shaft, borehole, fault, dyke, water-dam and fire-stopping below ground. It is used for correct and safe underground working.</li>
                <li><b>Vertical section:</b> Shows vertical projection of workings. It is needed when seam inclination is more than 30 degrees. In opencast mine, sections are made at intervals not more than 100 m.</li>
                <li><b>Ventilation plan:</b> Shows direction of air, air measuring points, doors, stoppings, fans and fire-stoppings. It is used for ventilation control.</li>
                <li><b>Joint survey plan:</b> It is made when workings of adjoining mines are within 60 m of the common boundary. It shows correct boundary and position of workings of both mines.</li>
                <li><b>Geological plan:</b> Shows geology of leasehold area, seam, fault, dyke and boreholes. It is used for mine planning and reserve calculation.</li>
                <li><b>Water-danger plan:</b> Shows river, pond, water bodies, waterlogged workings, water-dams and highest flood level. It is used to prevent inrush of water.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Surface, Underground, Vertical, Ventilation, Joint, Geological, Water-danger
            </div>
        `
    },
    {
        question: `10. What is the difference between a surface plan and an underground plan?`,
        answer: `
            <p><b><u>Surface Plan</u></b><br>
            1. It shows features on the surface of the earth.<br>
            2. It shows road, railway, river, building, power line and shaft opening.<br>
            3. It shows opencast working and subsidence.<br>
            4. It is used for surface layout, boundary and protection of buildings and other surface features.<br><br>

            <b><u>Underground Plan</u></b><br>
            1. It shows workings below ground.<br>
            2. It shows galleries, goaf, shaft with depth, borehole, fault, dyke, water-dam and fire-stopping.<br>
            3. It also shows important surface features within 200 m of the workings.<br>
            4. It is used for safe working, correct direction and knowing the position of underground workings.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Surface plan = ऊपर क्या है<br>
                Underground plan = नीचे क्या है
            </div>
        `
    },
    {
        question: `11. Why is a plan of abandoned workings important?`,
        answer: `
            <p>Abandoned workings may contain water, gas and fire. Roof may also fall in old goaf area. So, its plan is very important for safety.</p>

            <p><u><b>Importance:</b></u></p>
            <ol>
                <li>It shows exact position, extent and depth of old workings.</li>
                <li>It helps to prevent inrush of water and gas in new workings.</li>
                <li>It helps to keep a safe barrier between old and new workings.</li>
                <li>It helps in deciding where advance boreholes are needed.</li>
                <li>It helps to prevent subsidence and damage to surface buildings, roads and rivers.</li>
                <li>It is useful for reopening the mine, rescue work and sealing of fire area.</li>
                <li>It is a legal record for future mining and boundary disputes.</li>
                <li>After abandonment or closure, two true copies of up-to-date plans are submitted to the Chief Inspector within 30 days.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Old working = Water + Gas + Fire + Collapse danger<br>
                Plan = पहले से warning
            </div>
        `
    },
    {
        question: `12. When and how should plans be updated? What is the surveyor's responsibility in this?`,
        answer: `
            <p><b><u>When should plans be updated?</u></b></p>
            <ol>
                <li>Plans must be corrected and kept up to date, not earlier than three months. Means, update must be done at least in every three months.</li>
                <li>When workings advance or a new gallery, shaft, borehole, fault or water-dam is made, it must be surveyed and plotted on the plan.</li>
                <li>Before abandonment, closure or discontinuance of a mine, seam or section, plan must be brought fully up to date.</li>
            </ol>

            <p><b><u>How should plans be updated?</u></b></p>
            <ol>
                <li>Accurate survey and levelling is done from reference stations.</li>
                <li>New workings are plotted on the plan with standard signs and colours.</li>
                <li>Position of workings is shown by a dotted line through the ends of workings, with the date of last survey.</li>
                <li>Spot levels, contours and other new features are also shown.</li>
                <li>Surveyor signs and dates the plan, and manager countersigns it.</li>
            </ol>

            <p><b><u>Surveyor's responsibility:</u></b></p>
            <ol>
                <li>Plan must be prepared by him or under his personal supervision.</li>
                <li>He certifies that the plan is correct.</li>
                <li>He is responsible for the accuracy of the plan signed by him.</li>
                <li>If he has any doubt about accuracy, he must record it in the bound paged book and inform the manager.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                हर 3 month update, बंद होने से पहले full update<br>
                Surveyor का sign = Accuracy की जिम्मेदारी
            </div>
        `
    },
        {
        question: `13. Write the purpose and principle of chain surveying. When is it used?`,
        answer: `
            <p><b><u>Purpose:</u></b><br>
            Chain surveying is the simplest method of surveying. In this method, only linear measurements are taken in the field. No angle is measured. It is used to prepare a plan of a small area and to find its area.</p>

            <p><b><u>Principle:</u></b><br>
            Its principle is triangulation. The whole area is divided into a network of well-conditioned triangles. Only the lengths of the sides of triangles are measured by chain or tape.<br>
            A triangle can be plotted on paper if its three sides are known. Details like building, tree and boundary are located by offsets from the survey lines.<br>
            In a well-conditioned triangle, no angle should be less than 30 degrees or more than 120 degrees.</p>

            <p><u><b>When is it used:</b></u></p>
            <ol>
                <li>When the area is small.</li>
                <li>When the ground is fairly level and open.</li>
                <li>When details are few and simple.</li>
                <li>When very high accuracy is not required.</li>
            </ol>
            <p>It is not suitable for a large area, hilly area or an area with many obstacles.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Only length, no angle<br>
                Triangle = 3 sides known, plan ready
            </div>
        `
    },
    {
        question: `14. Write the names and uses of instruments used in chain surveying.`,
        answer: `
            <ol>
                <li><b>Chain:</b> To measure the length of main survey lines.</li>
                <li><b>Tape:</b> To measure short distances and offsets. Steel tape is more accurate.</li>
                <li><b>Ranging rod:</b> To mark survey stations and to range a straight line.</li>
                <li><b>Arrows or pins:</b> To mark the end of each chain length and to count the number of chains. Generally 10 arrows are used.</li>
                <li><b>Pegs:</b> To mark survey stations on the ground.</li>
                <li><b>Cross staff:</b> To set out a perpendicular from the chain line.</li>
                <li><b>Offset rod:</b> To measure short offsets and to align offset lines.</li>
                <li><b>Plumb bob:</b> To transfer a point vertically to the ground, mainly on sloping ground.</li>
                <li><b>Field book:</b> To record chainage, offsets and sketch of the area.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Measure = Chain, Tape<br>
                Mark = Rod, Peg, Arrow<br>
                Right angle = Cross staff
            </div>
        `
    },
    {
        question: `15. Explain the difference between Gunter's chain, Engineer's chain, Revenue chain, and Metric chain.`,
        answer: `
            <p><b><u>1. Gunter's Chain</u></b><br>
            1. Length is 66 feet.<br>
            2. It has 100 links.<br>
            3. Length of one link is 0.66 feet or 7.92 inches.<br>
            4. It was used for land measurement in acres. 10 square chains = 1 acre.<br><br>

            <b><u>2. Engineer's Chain</u></b><br>
            1. Length is 100 feet.<br>
            2. It has 100 links.<br>
            3. Length of one link is 1 foot.<br>
            4. It was used for engineering works like road and railway in FPS system.<br><br>

            <b><u>3. Revenue Chain</u></b><br>
            1. Length is 33 feet.<br>
            2. It has 16 links.<br>
            3. Length of one link is 2.0625 feet.<br>
            4. It was used for cadastral and land revenue survey in India.<br><br>

            <b><u>4. Metric Chain</u></b><br>
            1. Length is 20 metres or 30 metres.<br>
            2. 20 m chain has 100 links and 30 m chain has 150 links.<br>
            3. Length of one link is 0.2 metre or 20 cm.<br>
            4. It is used for general surveying at present.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Gunter = 66 ft, 100 links<br>
                Engineer = 100 ft, 100 links<br>
                Revenue = 33 ft, 16 links<br>
                Metric = 20 m, 100 links
            </div>
        `
    },
    {
        question: `16. What is ranging? Explain the methods of direct ranging and indirect ranging.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p>Ranging is the process of fixing intermediate points in a straight line between two end stations, so that chaining is done in a straight line.</p>

            <p><b><u>1. Direct Ranging</u></b><br>
            It is done when both end stations are visible from each other.<br>
            Surveyor stands behind the ranging rod at one end station. He directs the assistant to move the intermediate rod to left or right until all rods come in one straight line.</p>

            <p><b><u>2. Indirect Ranging</u></b><br>
            It is also called reciprocal ranging. It is done when end stations A and B are not visible from each other due to a hill or obstruction.</p>
            <ol>
                <li>Two intermediate points C and D are fixed near the line AB.</li>
                <li>From C, point B and D should be visible. From D, point A and C should be visible.</li>
                <li>Person at C directs person at D to come in line CB.</li>
                <li>Then person at D directs person at C to come in line DA.</li>
                <li>This process is repeated until A, C, D and B come in one straight line.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Direct = दोनों end दिखाई दें<br>
                Indirect = दोनों end न दिखें, बीच वाले एक-दूसरे को set करें
            </div>
        `
    },
    {
        question: `17. Write the process of chaining. What precautions should be taken during chaining?`,
        answer: `
            <p><b><u>Process of chaining:</u></b></p>
            <ol>
                <li>Fix pegs and ranging rods at both end stations and range the line.</li>
                <li>Two persons are needed. Front person is called leader and back person is called follower.</li>
                <li>Follower holds the zero end of chain at the starting station.</li>
                <li>Leader drags the chain forward, stretches it in line and fixes an arrow at the end of the chain.</li>
                <li>Follower picks up the previous arrow and both move forward.</li>
                <li>This process is repeated and number of arrows is counted.</li>
                <li>Last remaining length less than one chain is measured by tape or by counting links.</li>
                <li>Total length, chainage and offsets are recorded in the field book.</li>
            </ol>

            <p><u><b>Precautions during chaining:</b></u></p>
            <ol>
                <li>Check the length of chain before starting work.</li>
                <li>Remove all twists and kinks from the chain.</li>
                <li>Chain must be straight, taut and in correct line. It should not sag.</li>
                <li>Arrows must be fixed vertically and firmly in the ground.</li>
                <li>Count arrows carefully and exchange count between leader and follower.</li>
                <li>On sloping ground, keep the chain horizontal and use plumb bob.</li>
                <li>Do not pull the chain with a jerk.</li>
                <li>Record every measurement at once in the field book.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Leader आगे arrow लगाए, Follower पीछे arrow उठाए
            </div>
        `
    },
    {
        question: `18. What is a cross staff? Write its types and uses.`,
        answer: `
            <p>Cross staff is a simple instrument fixed on a pole or staff. It is used to set out a right angle, that is, a perpendicular from the chain line. It helps to find the foot of a perpendicular offset.</p>

            <p><u><b>Types of cross staff:</b></u></p>
            <ol>
                <li><b>Open cross staff:</b> It has two pairs of vertical slits at right angles. It can set out only 90 degrees angle.</li>
                <li><b>French cross staff:</b> It is an octagonal box with slits at 45 degrees and 90 degrees. It can set out 45 degrees and 90 degrees angles.</li>
                <li><b>Adjustable cross staff:</b> It has two drums, one over the other, with graduations. Upper drum can be rotated. It can set out any angle.</li>
            </ol>

            <p><u><b>Uses:</b></u></p>
            <ol>
                <li>To set out perpendicular offsets from chain line.</li>
                <li>To find the foot of perpendicular from an object to the chain line.</li>
                <li>To set out right angles for buildings and boundaries.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Open = 90 degrees only<br>
                French = 45 + 90 degrees<br>
                Adjustable = Any angle
            </div>
        `
    },
    {
        question: `19. What is an offset? Explain the difference between a perpendicular offset and an oblique offset.`,
        answer: `
            <p>Offset is the lateral distance measured from the chain line to an object like a building corner, tree or boundary point, to locate its position on the plan. Object is located by its chainage and offset.</p>

            <p><b><u>Perpendicular Offset</u></b><br>
            1. It is measured at right angle, that is 90 degrees, to the chain line.<br>
            2. It is the shortest distance from the object to the chain line.<br>
            3. It is set out by cross staff or optical square.<br>
            4. Only one chainage and one offset are needed.<br>
            5. Plotting is easy, so it is generally preferred.<br><br>

            <b><u>Oblique Offset</u></b><br>
            1. It is not measured at right angle to the chain line.<br>
            2. It is longer than the perpendicular distance.<br>
            3. It is used when perpendicular offset is difficult due to obstruction or object is far away.<br>
            4. Two tie distances are measured from two points on the chain line.<br>
            5. Plotting is done by intersection of two distances, so it takes more work.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Perpendicular = 90 degrees, shortest distance<br>
                Oblique = 90 degrees नहीं, 2 tie distances
            </div>
        `
    },
        {
        question: `20. How is the area of a field calculated using a cross staff survey? Explain with an example.`,
        answer: `
            <p>In cross staff survey, a chain line is run through the middle of the field. Perpendicular offsets are taken from the chain line to all corners of the field by cross staff. Chainage and offset of every corner are recorded in the field book.</p>
            <p>Field is divided into triangles and trapezoids. Area of each part is calculated and added.</p>
            <p><b>Area of triangle</b> = 1/2 x Base x Height<br>
            <b>Area of trapezoid</b> = 1/2 x (Sum of two parallel offsets) x Distance between offsets</p>

            <p><b><u>Example:</u></b><br>
            Chain line AD = 100 m is run through the field.<br>
            On one side, offset of B = 25 m at chainage 30 m and offset of C = 35 m at chainage 70 m.<br>
            On the other side, offset of E = 20 m at chainage 40 m and offset of F = 15 m at chainage 80 m.</p>

            <p><b>Area on first side:</b><br>
            Triangle = 1/2 x 30 x 25 = 375 sq m<br>
            Trapezoid = 1/2 x (25 + 35) x 40 = 1200 sq m<br>
            Triangle = 1/2 x 30 x 35 = 525 sq m<br>
            Total = 375 + 1200 + 525 = 2100 sq m</p>

            <p><b>Area on second side:</b><br>
            Triangle = 1/2 x 40 x 20 = 400 sq m<br>
            Trapezoid = 1/2 x (20 + 15) x 40 = 700 sq m<br>
            Triangle = 1/2 x 20 x 15 = 150 sq m<br>
            Total = 400 + 700 + 150 = 1250 sq m</p>

            <p><b>Total area of field</b> = 2100 + 1250 = <b>3350 sq m</b><br>
            = 3350 / 10000 = <b>0.335 hectare</b></p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Triangle = 1/2 x Base x Height<br>
                Trapezoid = 1/2 x Sum of offsets x Distance
            </div>
        `
    },
    {
        question: `21. Write the types of errors that occur in chain surveying: instrumental, personal, and natural errors.`,
        answer: `
            <p><b><u>1. Instrumental Errors</u></b><br>
            These errors occur due to faulty instrument.</p>
            <ol>
                <li>Chain is too long or too short.</li>
                <li>Links of chain are bent or worn out.</li>
                <li>Tape is stretched.</li>
                <li>Slits of cross staff are not exactly at right angle.</li>
                <li>Ranging rod is not straight.</li>
            </ol>

            <p><b><u>2. Personal Errors</u></b><br>
            These errors occur due to carelessness or mistake of the surveyor.</p>
            <ol>
                <li>Wrong reading or wrong recording.</li>
                <li>Reading chain from wrong end.</li>
                <li>Poor ranging and bad alignment.</li>
                <li>Chain is not kept taut and horizontal.</li>
                <li>Wrong marking of arrow or wrong counting of arrows.</li>
                <li>Careless plumbing on sloping ground.</li>
            </ol>

            <p><b><u>3. Natural Errors</u></b><br>
            These errors occur due to nature and ground condition.</p>
            <ol>
                <li>Change in temperature expands or contracts the tape.</li>
                <li>Wind blows the tape and ranging rod.</li>
                <li>Sagging of chain or tape due to its own weight.</li>
                <li>Sloping ground makes measured distance longer than horizontal distance.</li>
                <li>Arrow sinks in soft ground.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Instrumental = Tool गलत<br>
                Personal = इंसान गलत<br>
                Natural = मौसम और ground गलत
            </div>
        `
    },
    {
        question: `22. Explain the difference between cumulative error and compensating error, with examples.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><b><u>Cumulative Error</u></b><br>
            1. It is also called systematic error.<br>
            2. It occurs in the same direction every time.<br>
            3. It adds up with every measurement.<br>
            4. It is proportional to the length of line.<br>
            5. Its correction can be calculated and applied.<br>
            <b>Example:</b> Chain is too long or too short, measurement on slope, sagging of tape and temperature expansion.<br>
            If a 20 m chain is actually 20.05 m long, error in 10 chain lengths = 10 x 0.05 = 0.50 m.<br><br>

            <b><u>Compensating Error</u></b><br>
            1. It is also called accidental or random error.<br>
            2. It occurs sometimes in positive direction and sometimes in negative direction.<br>
            3. Positive and negative errors tend to cancel each other.<br>
            4. It is proportional to the square root of the length of line.<br>
            5. Its exact correction cannot be calculated. It is reduced by care and repetition.<br>
            <b>Example:</b> Incorrect marking of arrow, small error in reading and careless plumbing.<br>
            Errors of +2 cm, -1 cm, +1 cm and -2 cm cancel each other and total error becomes zero.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Cumulative = Same side, जुड़ता जाए<br>
                Compensating = Plus-minus, कटता जाए
            </div>
        `
    },
    {
        question: `23. What is slope correction? Write its formula and solve a numerical.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p>Distance measured along sloping ground is always more than the horizontal distance. The amount subtracted from slope distance to get horizontal distance is called slope correction. It is always negative.</p>

            <p><b><u>Formula:</u></b><br>
            Horizontal distance, D = L x cos theta<br>
            <b>Slope correction, C = L - D = L (1 - cos theta)</b><br><br>
            Where,<br>
            L = Length measured on slope<br>
            theta = Angle of slope with horizontal<br>
            D = Horizontal distance<br><br>
            If difference of height h between two ends is known, then approximately:<br>
            <b>C = h² / 2L</b></p>

            <p><b><u>Numerical:</u></b><br>
            Length measured on slope, L = 100 m<br>
            Angle of slope, theta = 10 degrees<br>
            cos 10 degrees = 0.9848<br><br>
            Slope correction, C = L (1 - cos theta)<br>
            C = 100 (1 - 0.9848)<br>
            C = 100 x 0.0152<br>
            C = 1.52 m<br><br>
            Horizontal distance = 100 - 1.52<br>
            <b>Horizontal distance = 98.48 m</b></p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Slope distance हमेशा ज्यादा, इसलिए correction हमेशा minus
            </div>
        `
    },
    {
        question: `24. How is the true distance calculated when the length of the chain is incorrect? Write a numerical with the formula.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p>If chain is too long, it covers more ground in every chain length, so true distance is more than measured distance. If chain is too short, true distance is less than measured distance.</p>

            <p><b><u>Formula:</u></b><br>
            <b>True distance = Measured distance x Actual length of chain / Nominal length of chain</b><br><br>
            Where,<br>
            Nominal length = Correct length written on chain, like 20 m<br>
            Actual length = Real length of incorrect chain<br><br>
            For area:<br>
            <b>True area = Measured area x (Actual length / Nominal length)²</b></p>

            <p><b><u>Numerical:</u></b><br>
            Distance measured by 20 m chain = 500 m<br>
            Chain is found 10 cm too long.<br>
            Actual length of chain = 20 m + 0.10 m = 20.10 m<br>
            Nominal length of chain = 20 m<br><br>
            True distance = 500 x 20.10 / 20<br>
            True distance = 500 x 1.005<br>
            <b>True distance = 502.5 m</b><br><br>
            Correction = 502.5 - 500 = +2.5 m</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Long chain = True distance ज्यादा<br>
                Short chain = True distance कम
            </div>
        `
    },
    {
        question: `25. Write the types of obstacles encountered along a chain line.`,
        answer: `
            <p>Obstacles in chain surveying are of three types:</p>

            <p><b><u>1. Vision obstructed, but chaining is free</u></b><br>
            End stations cannot see each other, but chaining can be done on the ground.<br>
            <b>Example:</b> Hill, rising ground and jungle.<br>
            <b>Method:</b> Reciprocal ranging is used.</p>

            <p><b><u>2. Chaining obstructed, but vision is free</u></b><br>
            End stations can see each other, but chain cannot be stretched across the obstacle.<br>
            <b>Example:</b> River, pond and lake.<br>
            <b>Method:</b> Perpendiculars and congruent or similar triangles are used. Pond can be chained around by equal perpendicular offsets.</p>

            <p><b><u>3. Both chaining and vision are obstructed</u></b><br>
            Neither chaining nor seeing across the obstacle is possible.<br>
            <b>Example:</b> Building and big rock.<br>
            <b>Method:</b> Equal perpendicular offset line is taken around the obstacle and chain line is prolonged on the other side.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Hill = देख नहीं सकते, चल सकते हैं<br>
                River = देख सकते हैं, चल नहीं सकते<br>
                Building = न देख सकते हैं, न चल सकते हैं
            </div>
        `
    },
    {
        question: `26. How is chaining done when chaining is obstructed but vision is clear? Explain with a diagram.<span class="corner-blink">V.V.I</span>`,
        answer: `When chaining is obstructed but vision is clear, Reciprocal Ranging Method is used.<br>

            <b>Procedure:</b><br>
            1. Select two end points A and B.<br>
            2. Place two ranging rods at A and B.<br>
            3. Select two intermediate points P and Q.<br>
            4. Adjust P and Q so that all points are in one straight line.<br>
            5. Measure the distance in small sections.<br>
            6. Add all distances to get the total length.<br>
            <b>Diagram:</b><br>
            <img src="img/26.jpg" width="320" height="280" >
        `
    },
    {
        question: `27. What method is adopted when vision is obstructed but chaining is clear?`,
        answer: `
            <p>Example is a hill or rising ground between stations A and B. A and B cannot see each other, but chaining can be done over the hill. In this case, <b>reciprocal ranging</b> method is adopted. It is also called indirect ranging.</p>

            <p><u><b>Method:</b></u></p>
            <ol>
                <li>Two assistants stand at intermediate points C and D, near the line AB.</li>
                <li>From C, station B and point D should be visible.</li>
                <li>From D, station A and point C should be visible.</li>
                <li>Assistant at C directs assistant at D to come in line CB.</li>
                <li>Then assistant at D directs assistant at C to come in line DA.</li>
                <li>This process is repeated until A, C, D and B come in one straight line.</li>
                <li>Then chaining is done from A to C, C to D and D to B.</li>
                <li>On sloping ground, chain is kept horizontal or slope correction is applied.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                दोनों end न दिखें,<br>
                तो बीच वाले C और D एक-दूसरे को line में set करें
            </div>
        `
    },
    {
        question: `28. Write the method of finding the area of a polygon using chain and cross staff survey.`,
        answer: `
            <p><u><b>Method:</b></u></p>
            <ol>
                <li>Walk around the polygon and fix pegs and ranging rods at all corners.</li>
                <li>Run a base line or chain line approximately through the middle of the polygon. It should be the longest line possible.</li>
                <li>Range the base line correctly and start chaining from one end.</li>
                <li>By cross staff, set out perpendicular offsets from the base line to every corner of the polygon.</li>
                <li>Measure the length of every offset by tape.</li>
                <li>Record chainage of foot of offset and length of offset in the field book. Write left side and right side offsets separately.</li>
                <li>Polygon is divided into right-angled triangles, trapezoids and rectangles.</li>
                <li>Calculate area of every part and add all areas.</li>
            </ol>

            <p><b><u>Formulas:</u></b><br>
            Area of triangle = 1/2 x Base x Height<br>
            Area of trapezoid = 1/2 x (Sum of two parallel offsets) x Distance between offsets<br>
            Area of rectangle = Length x Breadth<br><br>
            <b>Total area = Sum of areas of all triangles, trapezoids and rectangles on both sides of base line.</b><br>
            Area in hectare = Area in sq m / 10000</p>

            <p><u><b>Precautions:</b></u></p>
            <ol>
                <li>Base line should pass through the middle so that offsets are short.</li>
                <li>Offset must be exactly perpendicular to the base line.</li>
                <li>No corner of the polygon should be missed.</li>
                <li>Chainage and offset must be recorded at once in the field book.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Base line बीच में, offset दोनों side,<br>
                Polygon को टुकड़ों में बांटो और area जोड़ दो
            </div>
        `
    },
    {
      question: `week 5 to 9`,
      answer: ``,
    },
    {
        question: `1. What is a bearing? Explain the difference between WCB and RB, along with conversion rules.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p>Bearing of a line is the horizontal angle between the reference meridian, generally north, and the survey line.</p>

            <p><b><u>Whole Circle Bearing (WCB)</u></b><br>
            1. It is measured clockwise from north.<br>
            2. Its value is from 0 degrees to 360 degrees.<br>
            3. Only angle is written, like 40 degrees, 145 degrees.<br>
            4. Prismatic compass gives WCB.<br><br>

            <b><u>Reduced Bearing (RB)</u></b><br>
            1. It is also called Quadrantal Bearing.<br>
            2. It is measured from north or south, whichever is nearer, towards east or west.<br>
            3. Its value is from 0 degrees to 90 degrees.<br>
            4. Quadrant is also written, like N 40 degrees E, S 35 degrees E.<br>
            5. Surveyor's compass gives RB.</p>

            <p><b><u>Conversion Rules:</u></b><br>
            WCB 0 to 90 degrees, NE quadrant: RB = WCB, written as N (RB) E<br>
            WCB 90 to 180 degrees, SE quadrant: RB = 180 - WCB, written as S (RB) E<br>
            WCB 180 to 270 degrees, SW quadrant: RB = WCB - 180, written as S (RB) W<br>
            WCB 270 to 360 degrees, NW quadrant: RB = 360 - WCB, written as N (RB) W<br><br>

            <b>Example:</b><br>
            WCB 40 degrees = N 40 degrees E<br>
            WCB 145 degrees = S 35 degrees E<br>
            WCB 210 degrees = S 30 degrees W<br>
            WCB 300 degrees = N 60 degrees W<br><br>

            <b>RB to WCB:</b><br>
            N angle E: WCB = angle<br>
            S angle E: WCB = 180 - angle<br>
            S angle W: WCB = 180 + angle<br>
            N angle W: WCB = 360 - angle</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                WCB = पूरा circle, 0 to 360 degrees<br>
                RB = छोटा angle, 0 to 90 degrees, quadrant के साथ
            </div>
        `
    },
    {
        question: `2. What is an azimuth? How is it different from a bearing?`,
        answer: `
            <p>Azimuth of a line is the horizontal angle measured clockwise from true north to the survey line. Its value is from 0 degrees to 360 degrees. It is also called true bearing.</p>

            <p><b><u>Difference:</u></b><br>
            1. Azimuth is generally measured from true meridian.<br>
            2. Bearing is a general name. It may be measured from true, magnetic, grid or arbitrary meridian.<br>
            3. Azimuth is always written as whole circle angle, 0 to 360 degrees.<br>
            4. Bearing may be written as WCB or as RB with quadrant.<br>
            5. Magnetic bearing changes with place and time, but azimuth from true north remains fixed.</p>

            <p><b>Example:</b> If azimuth of a line is 135 degrees, its reduced bearing is S 45 degrees E.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Azimuth = True north से clockwise पूरा angle<br>
                Bearing = किसी भी meridian से लिया गया angle
            </div>
        `
    },
    {
        question: `3. Explain the types of meridians: True Meridian, Magnetic Meridian, Grid Meridian, and Arbitrary Meridian.`,
        answer: `
            <p>Meridian is the reference direction from which bearing of a line is measured.</p>

            <ol>
                <li><b>True Meridian:</b> It is the line through a point and the geographic north and south poles. It remains fixed. It is found by astronomical observations. Bearing from it is called true bearing or azimuth.</li>
                <li><b>Magnetic Meridian:</b> It is the direction shown by a freely suspended magnetic needle. It changes with place and time. Bearing from it is called magnetic bearing. Compass gives this bearing.</li>
                <li><b>Grid Meridian:</b> It is the line parallel to the central meridian of a map grid. It is used in map and large survey work. Bearing from it is called grid bearing.</li>
                <li><b>Arbitrary Meridian:</b> It is any convenient direction taken as north for a small local survey, generally towards a permanent object like a tower or temple. Bearing from it is called arbitrary bearing.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                True = Pole, fixed<br>
                Magnetic = Needle<br>
                Grid = Map<br>
                Arbitrary = अपनी सुविधा का permanent object
            </div>
        `
    },
    {
        question: `4. What is the relationship between Fore Bearing and Back Bearing? Explain with a numerical.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p>Bearing of a line in the direction of survey work is called fore bearing. Bearing of the same line in the opposite direction is called back bearing.</p>
            <p>Fore bearing and back bearing differ by exactly 180 degrees, if there is no local attraction.</p>

            <p><b><u>Formula:</u></b><br>
            If FB is less than 180 degrees, BB = FB + 180 degrees<br>
            If FB is more than 180 degrees, BB = FB - 180 degrees</p>

            <p><b><u>Numerical:</u></b><br>
            FB of line AB = 75 degrees<br>
            BB of line AB = 75 + 180 = <b>255 degrees</b><br><br>
            FB of line CD = 240 degrees<br>
            BB of line CD = 240 - 180 = <b>60 degrees</b></p>

            <p>In reduced bearing, angle remains same, only letters are reversed. N changes to S and E changes to W.<br>
            <b>Example:</b> FB = N 40 degrees E, so BB = S 40 degrees W.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                FB और BB में हमेशा 180 degrees का फर्क
            </div>
        `
    },
    {
        question: `5. How do you calculate an included angle from bearings? Explain using a traverse example.`,
        answer: `
            <p>Included angle is the interior angle between the previous line and the next line at a traverse station.</p>

            <p>For a clockwise traverse:<br>
            <b>Included angle = Back bearing of previous line - Fore bearing of next line</b><br>
            If answer is negative, add 360 degrees.<br>
            For an anticlockwise traverse, formula is reverse.</p>

            <p><b><u>Example:</u></b><br>
            In clockwise traverse ABCD, fore bearings are:<br>
            AB = 40 degrees, BC = 110 degrees, CD = 200 degrees, DA = 290 degrees</p>

            <p><b>Angle at A</b> = BB of DA - FB of AB<br>
            = (290 - 180) - 40 = 110 - 40 = <b>70 degrees</b><br><br>

            <b>Angle at B</b> = BB of AB - FB of BC<br>
            = (40 + 180) - 110 = 220 - 110 = <b>110 degrees</b><br><br>

            <b>Angle at C</b> = BB of BC - FB of CD<br>
            = (110 + 180) - 200 = 290 - 200 = <b>90 degrees</b><br><br>

            <b>Angle at D</b> = BB of CD - FB of DA<br>
            = (200 - 180) - 290 = 20 - 290 = -270 + 360 = <b>90 degrees</b><br><br>

            Sum of angles = 70 + 110 + 90 + 90 = <b>360 degrees</b><br>
            For quadrilateral, sum should be (2n - 4) x 90 = 360 degrees. So calculation is correct.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Clockwise traverse में:<br>
                Previous line का BB - Next line का FB
            </div>
        `
    },
    {
        question: `6. Draw a neat sketch of a prismatic compass and describe its parts and functions.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><b>Diagram:</b></p><br>
            <img src="img/prismatic compass.jpg" width="300" height="300">

            <br><p>Prismatic compass is used to measure magnetic bearing of a line. It gives whole circle bearing directly.</p>

            <p><u><b>Parts and functions:</b></u></p>
            <ol>
                <li><b>Compass box:</b> Circular box of non-magnetic metal, about 8 to 12 cm diameter. All parts are kept in it.</li>
                <li><b>Magnetic needle:</b> Broad magnetised needle. It points towards magnetic north and south.</li>
                <li><b>Graduated ring:</b> Aluminium ring fixed with the needle. It is graduated from 0 degrees to 360 degrees, generally to half degree.</li>
                <li><b>Pivot and agate cap:</b> Needle balances freely on the sharp pivot with the help of agate cap.</li>
                <li><b>Object vane:</b> Vertical vane with horse hair. Object or ranging rod is sighted through it.</li>
                <li><b>Sight vane:</b> It has a fine slit for the eye. Line of sight passes through sight vane and object vane.</li>
                <li><b>Prism:</b> It is opposite to the object vane. It magnifies the graduation, so reading can be taken while sighting the object.</li>
                <li><b>Prism cap:</b> It protects the prism from dust and moisture.</li>
                <li><b>Brake pin:</b> It is pressed to stop oscillation of the needle quickly.</li>
                <li><b>Lifting pin and lever:</b> When object vane is folded, it lifts the needle from the pivot. It prevents damage to pivot and needle.</li>
                <li><b>Glass cover:</b> It protects needle and graduated ring from dust and wind.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Object vane से देखो, Prism से reading पढ़ो,<br>
                Needle magnetic north बताएगी
            </div>
        `
    },
        {
        question: `7. What are magnetic declination and magnetic dip? What effect do they have on leveling or compass surveying?`,
        answer: `
            <p><b><u>Magnetic Declination</u></b><br>
            Magnetic declination is the horizontal angle between true meridian and magnetic meridian at a place. If magnetic north is east of true north, declination is east. If magnetic north is west of true north, declination is west. It changes with place and time.</p>

            <p><b><u>Magnetic Dip</u></b><br>
            Magnetic dip is the vertical angle which a freely suspended magnetic needle makes with the horizontal. In the northern hemisphere, north end of needle dips down. Dip is zero at magnetic equator and 90 degrees at magnetic poles.</p>

            <p><u><b>Effect on compass surveying:</b></u></p>
            <ol>
                <li>Compass gives magnetic bearing, not true bearing.</li>
                <li>True bearing = Magnetic bearing + East declination.</li>
                <li>True bearing = Magnetic bearing - West declination.</li>
                <li>Due to dip, needle tries to tilt. So needle is balanced by a small rider or counterweight.</li>
                <li>If needle is not balanced, it may drag on pivot or glass and reading becomes slow and inaccurate.</li>
            </ol>

            <p><u><b>Effect on leveling:</b></u><br>
            Declination and dip have no effect on ordinary leveling, because level instrument works by gravity and bubble, not by magnetic needle.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Declination = North इधर-उधर, horizontal angle<br>
                Dip = Needle ऊपर-नीचे, vertical angle
            </div>
        `
    },
    {
        question: `8. What is local attraction? How is it detected and corrected? Explain with a numerical.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p>Local attraction is the deflection of magnetic needle from magnetic meridian due to nearby iron, steel, electric wires, magnetic ore or other magnetic substances. Due to it, bearing observed at that station becomes wrong.</p>

            <p><b><u>Detection:</u></b><br>
            Fore bearing and back bearing of every line are taken. If difference between FB and BB is exactly 180 degrees, both end stations are free from local attraction. If difference is not 180 degrees, local attraction is present at one or both stations.</p>

            <p><b><u>Correction:</u></b><br>
            First find a line whose FB and BB differ by exactly 180 degrees. That line is correct. From that line, correction is carried to other stations one by one. Included angle method can also be used, because included angle is not affected by local attraction.</p>

            <p><b><u>Numerical:</u></b><br>
            Line AB: FB = 60 degrees, BB = 240 degrees, Difference = 180 degrees<br>
            Line BC: FB = 130 degrees, BB = 312 degrees, Difference = 182 degrees<br>
            Line CD: FB = 212 degrees, BB = 29 degrees, Difference = 183 degrees<br>
            Line DA: FB = 319 degrees, BB = 140 degrees, Difference = 179 degrees</p>

            <ol>
                <li>Line AB difference is 180 degrees, so A and B are free from local attraction. FB of BC = 130 degrees is correct.</li>
                <li>Correct BB of BC = 130 + 180 = 310 degrees. Observed BB is 312 degrees, so error at C is +2 degrees and correction at C is -2 degrees.</li>
                <li>Correct FB of CD = 212 - 2 = 210 degrees.</li>
                <li>Correct BB of CD = 210 - 180 = 30 degrees. Observed BB is 29 degrees, so error at D is -1 degree and correction at D is +1 degree.</li>
                <li>Correct FB of DA = 319 + 1 = 320 degrees.</li>
                <li>Correct BB of DA = 320 - 180 = 140 degrees, which is same as observed BB. So correction is checked.</li>
            </ol>

            <p><b>Corrected fore bearings:</b> AB = 60 degrees, BC = 130 degrees, CD = 210 degrees, DA = 320 degrees.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                FB - BB = 180 degrees नहीं,<br>
                तो local attraction है। सही line से correction शुरू करो
            </div>
        `
    },
    {
        question: `9. Explain the difference between an open traverse and a closed traverse. Where is each used?<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p>Traverse is a series of connected survey lines whose lengths and directions are measured.</p>

            <p><b><u>Open Traverse</u></b><br>
            1. It does not return to the starting point.<br>
            2. It starts at a known point and ends at an unknown point.<br>
            3. It does not form a closed polygon.<br>
            4. Errors cannot be checked easily, so errors may accumulate.<br>
            5. It is used for long and narrow works like road, canal, railway, pipeline and coast line.<br><br>

            <b><u>Closed Traverse</u></b><br>
            1. It returns to the starting point and forms a closed polygon, or ends at a known point.<br>
            2. Angular and linear errors can be checked and adjusted.<br>
            3. Area of the enclosed land can be calculated.<br>
            4. It is used for boundary of field, lake, forest, mine area and survey of large area.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Open traverse = Line आगे बढ़े<br>
                Closed traverse = घूमकर वापस आए
            </div>
        `
    },
    {
        question: `10. How is a closed traverse checked? State the rule for the sum of interior angles.`,
        answer: `
            <p><u><b>Checks in closed traverse:</b></u></p>
            <ol>
                <li><b>Angular check:</b> Sum of interior angles must follow the rule given below.</li>
                <li><b>Linear check:</b> Algebraic sum of latitudes should be zero and algebraic sum of departures should be zero.</li>
                <li><b>Bearing check:</b> Difference between FB and BB of every line should be 180 degrees. This checks local attraction.</li>
                <li><b>Plotting check:</b> Last point of traverse should meet the first point. If it does not meet, distance between them is closing error.</li>
            </ol>

            <p><b><u>Rule for sum of interior angles:</u></b><br>
            <b>Sum of interior angles = (2n - 4) x 90 degrees</b><br>
            or <b>Sum of interior angles = (n - 2) x 180 degrees</b><br>
            Where n = number of sides of traverse.<br><br>
            <b>Example:</b> For quadrilateral, n = 4<br>
            Sum = (2 x 4 - 4) x 90 = 4 x 90 = <b>360 degrees</b><br>
            For pentagon, n = 5, sum = <b>540 degrees</b>.</p>

            <p>Sum of exterior angles = (2n + 4) x 90 degrees.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                n sides हों तो interior angles का sum<br>
                = (n - 2) x 180 degrees
            </div>
        `
    },
    {
        question: `11. Write the types of errors that occur in a traverse.`,
        answer: `
            <p>Errors in traverse are mainly of two types: angular errors and linear errors.</p>

            <p><b><u>1. Angular Errors</u></b><br>
            These errors affect direction of lines.</p>
            <ol>
                <li>Wrong reading of bearing or angle.</li>
                <li>Wrong sighting of ranging rod.</li>
                <li>Compass not centred correctly over station.</li>
                <li>Local attraction at station.</li>
                <li>Needle is sluggish or pivot is blunt.</li>
            </ol>

            <p><b><u>2. Linear Errors</u></b><br>
            These errors affect length of lines.</p>
            <ol>
                <li>Chain or tape is too long or too short.</li>
                <li>Bad ranging and bad alignment.</li>
                <li>Chain is not taut, sags, or is not horizontal on slope.</li>
                <li>Wrong counting of arrows or wrong recording of length.</li>
            </ol>

            <p><u><b>Other classification:</b></u></p>
            <ol>
                <li><b>Instrumental errors:</b> Due to faulty compass, chain or theodolite.</li>
                <li><b>Personal errors:</b> Due to careless reading, recording, centring and sighting.</li>
                <li><b>Natural errors:</b> Due to wind, temperature, magnetic variation and local attraction.</li>
                <li><b>Cumulative errors:</b> Occur in same direction and add up.</li>
                <li><b>Compensating errors:</b> Occur in both directions and tend to cancel.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Angle गलत = Direction गलत<br>
                Length गलत = Position गलत
            </div>
        `
    },
    {
        question: `12. Write the method of finding included angles by taking bearings of the sides of a traverse with a prismatic compass.`,
        answer: `
            <p><u><b>Method:</b></u></p>
            <ol>
                <li>Fix pegs and ranging rods at all traverse stations.</li>
                <li>Set prismatic compass exactly over the station. Centre it and level the compass box.</li>
                <li>Sight the ranging rod at next station through object vane and read fore bearing through prism.</li>
                <li>Go to next station and take back bearing of the same line.</li>
                <li>In this way, take FB and BB of every side of traverse and record in field book.</li>
                <li>Check local attraction by difference of FB and BB. Correct bearings if needed.</li>
                <li>Find whether traverse is clockwise or anticlockwise.</li>
                <li>Calculate included angle at every station by formula.</li>
            </ol>

            <p><b><u>Formula:</u></b><br>
            For clockwise traverse:<br>
            <b>Included angle = BB of previous line - FB of next line</b><br><br>
            For anticlockwise traverse:<br>
            <b>Included angle = FB of next line - BB of previous line</b><br>
            If answer is negative, add 360 degrees.</p>

            <p><b><u>Example:</u></b><br>
            At station B, FB of AB = 40 degrees, so BB of AB = 220 degrees.<br>
            FB of BC = 110 degrees.<br>
            Included angle at B = 220 - 110 = <b>110 degrees</b>.</p>

            <p>At last, check sum of included angles. For n sides, sum should be (n - 2) x 180 degrees.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                पहले हर line का FB और BB लो,<br>
                फिर previous का BB - next का FB
            </div>
        `
    },
        {
        question: `13. Explain the terms used in leveling: Level Surface, Horizontal Line, Vertical Line, Datum, and Reduced Level.`,
        answer: `
            <ol>
                <li><b>Level Surface:</b> It is a curved surface parallel to the mean spheroidal surface of the earth. It is perpendicular to the plumb line at every point. Surface of still water in a lake is a level surface. All points on a level surface have the same reduced level.</li>
                <li><b>Horizontal Line:</b> It is a straight line tangential to the level surface at a point. It is perpendicular to the vertical line at that point. Level line is curved, but horizontal line is straight.</li>
                <li><b>Vertical Line:</b> It is the line in the direction of gravity. It is shown by a freely suspended plumb bob. It is taken as the line joining the point to the centre of the earth.</li>
                <li><b>Datum:</b> It is the reference surface or point from which heights and depths of other points are measured. Mean sea level is generally taken as datum. For small work, an assumed datum may be taken.</li>
                <li><b>Reduced Level (RL):</b> It is the height or depth of a point above or below the datum. <b>Example:</b> If a point is 250 m above mean sea level, its RL is 250.000 m.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Level surface = ठहरा हुआ पानी, curved<br>
                Horizontal line = सीधी tangent line<br>
                Vertical line = Plumb bob की line<br>
                Datum = Reference zero<br>
                RL = Datum से point की height
            </div>
        `
    },
    {
        question: `14. Write the types of levels: Dumpy Level, Tilting Level, and Automatic Level.`,
        answer: `
            <p>Level is an instrument used to get a horizontal line of sight for finding heights of points.</p>

            <p><b><u>1. Dumpy Level</u></b><br>
            1. Telescope is rigidly fixed to its support and vertical spindle.<br>
            2. Telescope can rotate in horizontal plane, but cannot tilt up or down.<br>
            3. Instrument is levelled by bubble tube and foot screws.<br>
            4. It is simple, compact and stable. Adjustment remains for long time.<br>
            5. It is used for general leveling work.<br><br>

            <b><u>2. Tilting Level</u></b><br>
            1. Telescope can be tilted slightly about a horizontal axis by a tilting screw.<br>
            2. Bubble is centred for every sight by tilting screw, without using foot screws again and again.<br>
            3. It gives quick and accurate leveling.<br>
            4. It is used for precise leveling work.<br>
            5. Bubble must be checked before every reading.<br><br>

            <b><u>3. Automatic Level</u></b><br>
            1. It is also called auto level or self-leveling level.<br>
            2. It has a compensator inside the telescope.<br>
            3. After rough leveling by circular bubble and foot screws, compensator automatically makes line of sight horizontal.<br>
            4. It is quick and easy to use.<br>
            5. It is commonly used in building, road and general construction work.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Dumpy = Telescope fixed<br>
                Tilting = Screw से telescope tilt<br>
                Automatic = Compensator खुद level करे
            </div>
        `
    },
    {
        question: `15. What is a bench mark? Write its types: GTS, Permanent, Arbitrary, and Temporary Bench Mark.`,
        answer: `
            <p>Bench mark is a fixed reference point of known reduced level. Leveling work is started from a bench mark and checked on it.</p>

            <p><u><b>Types of bench mark:</b></u></p>
            <ol>
                <li><b>GTS Bench Mark:</b> GTS means Great Trigonometrical Survey. These bench marks are established by Survey of India with very high accuracy at large intervals all over the country. Their RL is referred to mean sea level.</li>
                <li><b>Permanent Bench Mark:</b> These are established by government departments like PWD, Railways and Irrigation Department with reference to GTS bench marks. They are fixed on permanent structures like bridge, culvert, building plinth or milestone.</li>
                <li><b>Arbitrary Bench Mark:</b> When no known bench mark is available, RL of a local point is assumed, generally 100.000 m. It is used for small works where only relative levels are needed.</li>
                <li><b>Temporary Bench Mark:</b> It is fixed at the end of a day's work on a tree root, rock, peg or corner of building, so that work can be started again from the same point next day.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                GTS = Survey of India<br>
                Permanent = सरकारी permanent structure<br>
                Arbitrary = Assumed RL, जैसे 100.000 m<br>
                Temporary = कल काम वहीं से शुरू करने के लिए
            </div>
        `
    },
    {
        question: `16. How are the temporary adjustments of a dumpy level performed? Write with steps.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p>Temporary adjustments are done at every setup of instrument before taking readings. They are: setting up, levelling up and focusing.</p>

            <p><b><u>1. Setting up the level</u></b></p>
            <ol>
                <li>Spread tripod legs well apart and fix them firmly in the ground.</li>
                <li>Keep tripod head approximately level and at convenient height.</li>
                <li>Fix instrument on tripod by centre screw.</li>
                <li>Bring all foot screws in the centre of their run.</li>
            </ol>

            <p><b><u>2. Levelling up</u></b></p>
            <ol>
                <li>Turn telescope parallel to any two foot screws.</li>
                <li>Turn both foot screws equally inward or outward till bubble comes to centre.</li>
                <li>Turn telescope through 90 degrees, so that it comes over the third foot screw.</li>
                <li>Centre the bubble by turning the third foot screw.</li>
                <li>Repeat the process till bubble remains in centre in all directions.</li>
            </ol>

            <p><b><u>3. Focusing and removal of parallax</u></b></p>
            <ol>
                <li>Direct telescope towards sky or white paper and turn eyepiece till cross-hairs look sharp and black.</li>
                <li>Sight the staff and turn focusing screw till staff graduations look clear.</li>
                <li>Move eye slightly up, down and sidewise. Cross-hairs should not move with respect to staff image.</li>
                <li>If cross-hairs move, parallax is present. Remove it by focusing eyepiece and objective again.</li>
                <li>Check bubble in centre before taking reading.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                पहले Set करो, फिर Bubble centre करो,<br>
                फिर Cross-hair और Staff clear करो
            </div>
        `
    },
        {
        question: `17. Write the meanings of B.S., I.S., F.S., C.P., and H.I., and explain their uses in leveling.`,
        answer: `
            <ol>
                <li><b>B.S. (Back Sight):</b> It is the first staff reading taken after setting up the instrument. It is taken on a point of known RL, like bench mark or change point. It is used to find H.I. It is also called plus sight.</li>
                <li><b>I.S. (Intermediate Sight):</b> It is any staff reading taken between back sight and fore sight from the same setup. It is taken on a point whose RL is to be found. It is also called minus sight.</li>
                <li><b>F.S. (Fore Sight):</b> It is the last staff reading taken before shifting the instrument, or at the final point. It is used to find RL of change point or final point. It is also called minus sight.</li>
                <li><b>C.P. (Change Point):</b> It is the point on which fore sight is taken from old setup and back sight is taken from new setup. It is used to carry RL forward when instrument is shifted. It is also called turning point.</li>
                <li><b>H.I. (Height of Instrument):</b> It is the RL of line of sight or plane of collimation. It is not the physical height of tripod.<br>
                <b>H.I. = RL of known point + B.S.</b><br>
                <b>RL of point = H.I. - Staff reading</b></li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                B.S. = पहले, known point पर<br>
                I.S. = बीच के points पर<br>
                F.S. = आखिरी reading<br>
                C.P. = F.S. और B.S. दोनों<br>
                H.I. = Line of sight का RL
            </div>
        `
    },
    {
        question: `18. Explain the difference between simple leveling and differential leveling.`,
        answer: `
            <p><b><u>Simple Leveling</u></b><br>
            1. Difference of level between two points is found from one setup of instrument.<br>
            2. Both points are near and visible from instrument.<br>
            3. No change point is needed.<br>
            4. Back sight is taken on known point and fore sight on other point.<br>
            5. It is quick and used for small work.<br><br>

            <b><u>Differential Leveling</u></b><br>
            1. Difference of level is found by many setups of instrument.<br>
            2. It is done when points are far apart, height difference is large, or obstacle comes in between.<br>
            3. Change points are used to carry RL forward step by step.<br>
            4. It takes more time and calculation.<br>
            5. It is used for long lines like road, canal, railway and pipeline.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Simple leveling = एक setup<br>
                Differential leveling = C.P. से आगे बढ़ते जाओ
            </div>
        `
    },
    {
        question: `19. Write the method of finding RL by the Plane of Collimation (H.I.) method, with a numerical.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p>In this method, height of instrument is found for every setup, and RL of every point is found from that H.I.</p>

            <p><b><u>Formula:</u></b><br>
            <b>H.I. = RL of known point + B.S.</b><br>
            <b>RL of point = H.I. - I.S. or F.S.</b></p>

            <p><u><b>Method:</b></u></p>
            <ol>
                <li>Take B.S. on bench mark or change point.</li>
                <li>Add B.S. to known RL to get H.I.</li>
                <li>Subtract I.S. or F.S. from H.I. to get RL of point.</li>
                <li>After shifting instrument, take B.S. on change point and find new H.I.</li>
            </ol>

            <p><b><u>Numerical:</u></b><br>
            RL of bench mark A = 100.000 m<br>
            Readings: A B.S. = 1.500, B I.S. = 1.200, C I.S. = 1.800, D F.S. = 2.100, D B.S. = 1.400, E I.S. = 0.900, F F.S. = 1.600</p>

            <p><b>First setup:</b><br>
            H.I. = 100.000 + 1.500 = <b>101.500 m</b><br>
            RL of B = 101.500 - 1.200 = <b>100.300 m</b><br>
            RL of C = 101.500 - 1.800 = <b>99.700 m</b><br>
            RL of D, change point = 101.500 - 2.100 = <b>99.400 m</b><br><br>

            <b>Second setup:</b><br>
            H.I. = 99.400 + 1.400 = <b>100.800 m</b><br>
            RL of E = 100.800 - 0.900 = <b>99.900 m</b><br>
            RL of F = 100.800 - 1.600 = <b>99.200 m</b></p>

            <p><b><u>Arithmetical check:</u></b><br>
            Sum of B.S. - Sum of F.S. = Last RL - First RL<br>
            (1.500 + 1.400) - (2.100 + 1.600) = 99.200 - 100.000<br>
            2.900 - 3.700 = -0.800, and 99.200 - 100.000 = -0.800. Check is correct.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Known RL + B.S. = H.I.<br>
                H.I. - Staff reading = Point का RL
            </div>
        `
    },
    {
        question: `20. Write the method of finding RL by the Rise and Fall method, with a numerical.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p>In this method, every staff reading is compared with previous staff reading of the same setup. Difference gives rise or fall of point.</p>

            <p><b><u>Rule:</u></b><br>
            <b>Previous reading - Present reading = Rise or Fall</b><br>
            If present reading is smaller, point is higher, so it is rise.<br>
            If present reading is bigger, point is lower, so it is fall.<br>
            <b>RL of present point = RL of previous point + Rise</b><br>
            <b>RL of present point = RL of previous point - Fall</b></p>

            <p><b><u>Numerical:</u></b><br>
            Same readings as previous question. RL of A = 100.000 m.</p>

            <p>A to B: 1.500 - 1.200 = 0.300 rise<br>
            RL of B = 100.000 + 0.300 = <b>100.300 m</b><br><br>

            B to C: 1.200 - 1.800 = -0.600, means 0.600 fall<br>
            RL of C = 100.300 - 0.600 = <b>99.700 m</b><br><br>

            C to D: 1.800 - 2.100 = -0.300, means 0.300 fall<br>
            RL of D, change point = 99.700 - 0.300 = <b>99.400 m</b><br><br>

            Instrument is shifted. New B.S. on D = 1.400. B.S. is not compared with previous F.S., because both are on same point from different setups.<br><br>

            D to E: 1.400 - 0.900 = 0.500 rise<br>
            RL of E = 99.400 + 0.500 = <b>99.900 m</b><br><br>

            E to F: 0.900 - 1.600 = -0.700, means 0.700 fall<br>
            RL of F = 99.900 - 0.700 = <b>99.200 m</b></p>

            <p><b><u>Arithmetical check:</u></b><br>
            Sum of B.S. - Sum of F.S. = Sum of Rise - Sum of Fall = Last RL - First RL<br>
            2.900 - 3.700 = 0.800 - 1.600 = 99.200 - 100.000 = -0.800. Check is correct.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Reading छोटी = Point ऊंचा = Rise<br>
                Reading बड़ी = Point नीचा = Fall
            </div>
        `
    },
    {
        question: `21. Compare the Plane of Collimation method and the Rise and Fall method. Which one is more accurate and why? Write the arithmetical checks for both.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><b><u>Plane of Collimation (H.I.) Method</u></b><br>
            1. H.I. is calculated for every setup.<br>
            2. RL of point = H.I. - staff reading.<br>
            3. Calculation is simple and fast.<br>
            4. It is good when intermediate sights are many, like profile and cross-section work.<br>
            5. Intermediate sights are not checked by arithmetical check.<br><br>

            <b><u>Rise and Fall Method</u></b><br>
            1. Every reading is compared with previous reading.<br>
            2. Rise is added and fall is subtracted from previous RL.<br>
            3. Calculation is more and slow.<br>
            4. It is good when intermediate sights are less and full check is needed.<br>
            5. All readings, B.S., I.S. and F.S., are checked.</p>

            <p><b><u>Which is more accurate?</u></b><br>
            Rise and fall method is considered more accurate and reliable in calculation, because it gives complete check on intermediate sights also. In H.I. method, mistake in I.S. calculation is not caught by check. Field reading accuracy depends on instrument and observer in both methods.</p>

            <p><b><u>Arithmetical checks:</u></b><br>
            <b>H.I. method:</b><br>
            Sum of B.S. - Sum of F.S. = Last RL - First RL<br><br>
            <b>Rise and fall method:</b><br>
            Sum of B.S. - Sum of F.S. = Sum of Rise - Sum of Fall = Last RL - First RL</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                H.I. method = Fast, I.S. check नहीं<br>
                Rise-Fall method = Slow, पूरा check
            </div>
        `
    },
    {
        question: `22. Write the practical method of finding the elevations of different points using a dumpy level.`,
        answer: `
            <p><b>Instruments required:</b> Dumpy level, tripod, leveling staff, pegs and field book.</p>

            <p><u><b>Practical method:</b></u></p>
            <ol>
                <li>Select a bench mark of known RL. If no bench mark is available, assume RL of a fixed point as 100.000 m.</li>
                <li>Mark all points whose elevations are to be found.</li>
                <li>Set dumpy level at a suitable place, nearly midway between bench mark and points.</li>
                <li>Do temporary adjustments: setting up, levelling up by foot screws, focusing and removal of parallax.</li>
                <li>Hold staff vertically on bench mark and take back sight. Record it in field book.</li>
                <li>Hold staff vertically on every point one by one and take intermediate sights. Check bubble before every reading.</li>
                <li>Take fore sight on last point. If instrument has to be shifted, take fore sight on a firm change point.</li>
                <li>Shift instrument to new position. Staff remains on same change point. Take back sight on change point.</li>
                <li>Continue taking intermediate sights and fore sight till final point is reached.</li>
                <li>If possible, close leveling on known bench mark to check error.</li>
                <li>Calculate RL of all points by H.I. method or rise and fall method.</li>
                <li>Apply arithmetical check.</li>
            </ol>

            <p><u><b>Precautions:</b></u></p>
            <ol>
                <li>Staff should be held vertical.</li>
                <li>Bubble should be in centre before reading.</li>
                <li>Parallax should be removed.</li>
                <li>Change point should be firm and staff should not move while shifting instrument.</li>
                <li>Distance of back sight and fore sight should be nearly equal.</li>
                <li>Readings should be recorded immediately and clearly.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Bench mark पर B.S., points पर I.S.,<br>
                Instrument shift हो तो C.P. पर F.S. और B.S.
            </div>
        `
    },
        {
        question: `23. Explain Fly Leveling, Check Leveling, Profile Leveling, and Cross Sectioning.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <ol>
                <li><b>Fly Leveling:</b> It is differential leveling done quickly to transfer RL from one bench mark to another point or temporary bench mark. Only back sights and fore sights are taken, intermediate sights are not taken. It is used to connect bench mark with starting point of work.</li>
                <li><b>Check Leveling:</b> It is leveling done to check accuracy of levels or bench marks fixed earlier. Level line is run again and closed on known bench mark. Difference in RL shows error of work.</li>
                <li><b>Profile Leveling:</b> It is leveling along a fixed line, generally centre line of road, canal, railway or haul road. Levels are taken at regular intervals and at change of slope. It is also called longitudinal sectioning.</li>
                <li><b>Cross Sectioning:</b> It is leveling on both sides of centre line at right angle to it. Levels are taken at different distances left and right of centre line. It shows shape of ground across the line and is used for earthwork quantity.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Fly = RL जल्दी ले जाओ, सिर्फ B.S. और F.S.<br>
                Check = दोबारा करके check करो<br>
                Profile = Centre line के साथ<br>
                Cross = Centre line के दोनों side
            </div>
        `
    },
    {
        question: `24. How are longitudinal sections and cross sections plotted? What are their uses in a mine?`,
        answer: `
            <p><b><u>Plotting of Longitudinal Section (L-Section)</u></b></p>
            <ol>
                <li>Chainage or distance is plotted on horizontal axis.</li>
                <li>Reduced level is plotted on vertical axis.</li>
                <li>Horizontal scale is generally 1:1000 and vertical scale 1:100, so height difference is seen clearly.</li>
                <li>A datum line is taken below the lowest RL.</li>
                <li>Points are plotted and joined to get ground line.</li>
                <li>Formation level or grade line is also drawn. Chainage and RL are written below the section.</li>
            </ol>

            <p><b><u>Plotting of Cross Section</u></b></p>
            <ol>
                <li>Cross section is plotted separately for every chainage.</li>
                <li>Distance left and right of centre line is plotted on horizontal axis.</li>
                <li>Reduced level is plotted on vertical axis.</li>
                <li>Generally same scale, like 1:100, is used for both axes.</li>
                <li>Centre line, formation width, formation level and side slopes are marked.</li>
            </ol>

            <p><u><b>Uses in a mine:</b></u></p>
            <ol>
                <li>To fix gradient of haul road and ramp.</li>
                <li>To check bench level, bench height and bench width.</li>
                <li>To fix gradient of drain and sump.</li>
                <li>To calculate quantity of excavation and filling.</li>
                <li>For overburden dump, railway siding, conveyor line and surface layout.</li>
                <li>To know rise and fall of ground along proposed line.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                L-Section = लंबाई में gradient<br>
                Cross Section = चौड़ाई में shape और quantity
            </div>
        `
    },
    {
        question: `25. Write the errors that occur in leveling and the precautions to avoid them.`,
        answer: `
            <p><b><u>1. Instrumental Errors</u></b><br>
            Collimation error, sluggish bubble, wrong staff graduation, loose tripod and imperfect adjustment of instrument.<br>
            <b>Precaution:</b> Do permanent adjustment of level, check staff, tighten tripod and keep distance of B.S. and F.S. nearly equal.<br><br>

            <b><u>2. Personal Errors</u></b><br>
            Bubble not in centre, parallax not removed, staff not held vertical, wrong reading, wrong booking, wrong calculation and change point disturbed.<br>
            <b>Precaution:</b> Centre bubble before every reading, remove parallax, hold staff vertical, read and book carefully, keep change point firm and apply arithmetical check.<br><br>

            <b><u>3. Natural Errors</u></b><br>
            Earth curvature, refraction, wind, strong sun, temperature change and settlement of instrument or staff.<br>
            <b>Precaution:</b> Keep sight distance short, avoid leveling in strong heat and wind, set instrument on firm ground and shade instrument if needed.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Bubble centre, Staff vertical,<br>
                B.S. और F.S. की distance बराबर
            </div>
        `
    },
    {
        question: `26. Write the method of fixing a bench mark with respect to a Temporary Bench Mark by fly leveling.`,
        answer: `
            <p><u><b>Method:</b></u></p>
            <ol>
                <li>Select a stable and permanent point for new bench mark, like concrete pillar, building plinth or fixed rock. Mark it clearly by cross and paint.</li>
                <li>Note RL of temporary bench mark from which leveling is to be started.</li>
                <li>Set level near temporary bench mark, do temporary adjustments and take back sight on temporary bench mark.</li>
                <li>Take fore sight on a firm change point. Shift instrument and take back sight on same change point.</li>
                <li>Continue fly leveling by only back sights and fore sights. Intermediate sights are not taken.</li>
                <li>Take final fore sight on new bench mark and calculate its RL by H.I. method or rise and fall method.</li>
                <li>Run fly leveling back from new bench mark to temporary bench mark for check, preferably by different change points.</li>
                <li>If closing error is small and within limit, accept RL of new bench mark. If error is large, repeat the work.</li>
                <li>Record RL, date, place and description of bench mark in field book and protect the point.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Fly leveling में सिर्फ B.S. और F.S.,<br>
                जाओ और वापस आकर check करो
            </div>
        `
    },
    {
        question: `27. Compare the different types of bench marks.`,
        answer: `
            <p><b><u>GTS Bench Mark</u></b><br>
            Established by Survey of India. Accuracy is highest. RL is referred to mean sea level. It is fixed on permanent pillar or structure and used for long time as national reference.<br><br>

            <b><u>Permanent Bench Mark</u></b><br>
            Established by government departments like PWD, Railways and Irrigation Department with reference to GTS bench mark. It is fixed on bridge, culvert, building or milestone and used for long time in an area or project.<br><br>

            <b><u>Arbitrary Bench Mark</u></b><br>
            Established by surveyor himself. RL is assumed, generally 100.000 m. It is used for small work where only relative levels are needed.<br><br>

            <b><u>Temporary Bench Mark</u></b><br>
            Established by survey party at end of day's work or during work. It is fixed on tree root, rock, peg or building corner. It is used for short time to start work again from same point.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                GTS = Survey of India, सबसे accurate<br>
                Permanent = सरकारी department, permanent structure<br>
                Arbitrary = Assumed RL 100.000 m<br>
                Temporary = थोड़े समय के लिए
            </div>
        `
    },
    {
        question: `28. Take an example of a leveling field book, reduce the levels by both methods, and apply the checks.`,
        answer: `
            <p>RL of bench mark A is 200.000 m. Staff readings are recorded in field book as below.</p>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Point</th>
                            <th>B.S.</th>
                            <th>I.S.</th>
                            <th>F.S.</th>
                            <th>Rise</th>
                            <th>Fall</th>
                            <th>H.I.</th>
                            <th>RL</th>
                            <th>Remarks</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>A</td>
                            <td>1.250</td>
                            <td>-</td>
                            <td>-</td>
                            <td>-</td>
                            <td>-</td>
                            <td>201.250</td>
                            <td>200.000</td>
                            <td>Bench Mark</td>
                        </tr>
                        <tr>
                            <td>B</td>
                            <td>-</td>
                            <td>1.650</td>
                            <td>-</td>
                            <td>-</td>
                            <td>0.400</td>
                            <td>-</td>
                            <td>199.600</td>
                            <td></td>
                        </tr>
                        <tr>
                            <td>C</td>
                            <td>-</td>
                            <td>0.950</td>
                            <td>-</td>
                            <td>0.700</td>
                            <td>-</td>
                            <td>-</td>
                            <td>200.300</td>
                            <td></td>
                        </tr>
                        <tr>
                            <td>D</td>
                            <td>1.100</td>
                            <td>-</td>
                            <td>2.050</td>
                            <td>-</td>
                            <td>1.100</td>
                            <td>200.300</td>
                            <td>199.200</td>
                            <td>Change Point</td>
                        </tr>
                        <tr>
                            <td>E</td>
                            <td>-</td>
                            <td>1.500</td>
                            <td>-</td>
                            <td>-</td>
                            <td>0.400</td>
                            <td>-</td>
                            <td>198.800</td>
                            <td></td>
                        </tr>
                        <tr>
                            <td>F</td>
                            <td>-</td>
                            <td>0.800</td>
                            <td>-</td>
                            <td>0.700</td>
                            <td>-</td>
                            <td>-</td>
                            <td>199.500</td>
                            <td></td>
                        </tr>
                        <tr>
                            <td>G</td>
                            <td>-</td>
                            <td>-</td>
                            <td>1.900</td>
                            <td>-</td>
                            <td>1.100</td>
                            <td>-</td>
                            <td>198.400</td>
                            <td>Last Point</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <br>
            <p><b><u>By H.I. Method:</u></b><br>
            First H.I. = 200.000 + 1.250 = 201.250 m<br>
            RL of B = 201.250 - 1.650 = 199.600 m<br>
            RL of C = 201.250 - 0.950 = 200.300 m<br>
            RL of D = 201.250 - 2.050 = 199.200 m<br>
            Second H.I. = 199.200 + 1.100 = 200.300 m<br>
            RL of E = 200.300 - 1.500 = 198.800 m<br>
            RL of F = 200.300 - 0.800 = 199.500 m<br>
            RL of G = 200.300 - 1.900 = 198.400 m</p>

            <p><b><u>By Rise and Fall Method:</u></b><br>
            A to B: 1.250 - 1.650 = 0.400 fall, RL of B = 199.600 m<br>
            B to C: 1.650 - 0.950 = 0.700 rise, RL of C = 200.300 m<br>
            C to D: 0.950 - 2.050 = 1.100 fall, RL of D = 199.200 m<br>
            D to E: 1.100 - 1.500 = 0.400 fall, RL of E = 198.800 m<br>
            E to F: 1.500 - 0.800 = 0.700 rise, RL of F = 199.500 m<br>
            F to G: 0.800 - 1.900 = 1.100 fall, RL of G = 198.400 m</p>

            <p><b><u>Checks:</u></b><br>
            Sum of B.S. = 1.250 + 1.100 = 2.350<br>
            Sum of F.S. = 2.050 + 1.900 = 3.950<br>
            Sum of B.S. - Sum of F.S. = 2.350 - 3.950 = -1.600<br><br>
            Sum of Rise = 0.700 + 0.700 = 1.400<br>
            Sum of Fall = 0.400 + 1.100 + 0.400 + 1.100 = 3.000<br>
            Sum of Rise - Sum of Fall = 1.400 - 3.000 = -1.600<br><br>
            Last RL - First RL = 198.400 - 200.000 = -1.600<br>
            All three values are equal, so reduction is correct.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Sum B.S. - Sum F.S. = Sum Rise - Sum Fall<br>
                = Last RL - First RL
            </div>
        `
    },
    {
      question: ` from 10 to 13`,
      answer: ``,
    },
    
    {
        question: `1. How is shaft depth measured? Write the different methods.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p>Shaft depth is the vertical distance from a fixed point at shaft collar or surface datum to shaft bottom, level or any underground point.</p>

            <p><u><b>Methods of measuring shaft depth:</b></u></p>
            <ol>
                <li><b>Steel tape method:</b> A long calibrated steel tape is suspended vertically in the shaft with a weight at bottom. Levels at surface and underground take simultaneous readings on the tape. Difference of tape readings gives vertical distance between the two lines of sight. This is the common and accurate method.</li>
                <li><b>Wire method:</b> A piano wire or steel wire with heavy plumb bob is hung in the shaft. Marks are made on wire at surface datum and underground level. Distance between marks is measured to get depth.</li>
                <li><b>EDM or laser method:</b> EDM, laser distance meter or total station is set at surface and reflector is kept at shaft bottom. Vertical distance is measured directly by instrument.</li>
                <li><b>Winding rope or depth indicator method:</b> Cage is lowered to bottom and depth is read from depth indicator or calculated from drum revolutions and rope length. It is rough method because rope stretches and may slip.</li>
                <li><b>Chain and angle method:</b> In shallow shaft or incline, slope distance and angle of inclination are measured. Vertical depth = Slope distance x sin(angle).</li>
            </ol>

            <p>Corrections for temperature, tension and tape standardization are applied in steel tape method.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Tape shaft में लटकाओ,<br>
                ऊपर और नीचे simultaneous reading लो,<br>
                Difference ही depth है
            </div>
        `
    },
    {
        question: `2. What is an underground bench mark? How is it established by levelling?<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p>Underground bench mark is a fixed point underground whose reduced level is known with respect to surface datum. It is generally fixed by a brass plug or steel pin cemented in wall near shaft inset or level. All underground levelling, gradient and drainage work is started from it.</p>

            <p><u><b>Method of establishing:</b></u></p>
            <ol>
                <li>Fix a surface bench mark of known RL near shaft collar.</li>
                <li>Fix underground bench mark in solid wall near shaft bottom or inset.</li>
                <li>Suspend a calibrated steel tape vertically in shaft with suitable weight. Tape should hang free and should not touch shaft side or guides.</li>
                <li>Set one level at surface and another level underground.</li>
                <li>Take back sight on surface bench mark and reading on tape at surface.</li>
                <li>At the same time, take reading on tape underground and staff reading on underground bench mark.</li>
                <li>Difference of tape readings gives vertical distance between surface and underground lines of sight.</li>
                <li>Calculate RL of underground bench mark. Repeat observation and take mean value.</li>
            </ol>

            <p><b><u>Example:</u></b><br>
            RL of surface bench mark = 300.000 m<br>
            Back sight on surface bench mark = 1.200 m<br>
            H.I. at surface = 300.000 + 1.200 = 301.200 m<br>
            Tape reading at surface = 2.000 m<br>
            RL of surface line of sight on tape = 301.200 - 2.000 = 299.200 m<br>
            Tape reading underground = 152.000 m<br>
            Vertical distance = 152.000 - 2.000 = 150.000 m<br>
            RL of underground line of sight = 299.200 - 150.000 = 149.200 m<br>
            Staff reading on underground bench mark = 1.400 m<br>
            RL of underground bench mark = 149.200 - 1.400 = <b>147.800 m</b></p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Surface bench mark का RL<br>
                steel tape के द्वारा नीचे ले जाओ
            </div>
        `
    },
    {
        question: `3. What is trigonometrical levelling? Explain its principle.`,
        answer: `
            <p><b>Diagram:</b></p><br>
            <img src="img/Trigonometrical Levelling.jpg" width="320" height="290">

            <br>
            <p>Trigonometrical levelling is the method of finding difference of elevation between two points from measured vertical angle and horizontal distance between them. Theodolite or total station is used in this method.</p>

            <p><b><u>Principle:</u></b><br>
            It is based on right-angled triangle. If horizontal distance between instrument station A and point B is D and vertical angle of elevation is alpha, then height of B above instrument axis is D tan alpha.</p>

            <p><b>RL of B = RL of A + Height of instrument + D tan alpha - Height of target</b></p>

            <p>For angle of elevation, D tan alpha is added. For angle of depression, D tan alpha is subtracted. For long distance, correction for curvature and refraction is also applied.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Distance x tan(vertical angle)<br>
                = Height difference
            </div>
        `
    },
    {
        question: `4. Write the advantages of trigonometrical levelling.`,
        answer: `
            <ol>
                <li>It is useful in hilly and steep ground where spirit levelling is slow and difficult.</li>
                <li>Elevation of inaccessible points like top of headgear, chimney, tower and high bench can be found.</li>
                <li>Long distance can be covered from one setup, so work is fast.</li>
                <li>It is useful across river, gorge, quarry, shaft and deep excavation.</li>
                <li>Horizontal distance and height difference can be found from same instrument setup.</li>
                <li>Less staff work and less number of change points are needed.</li>
                <li>It is useful in topographic survey and contouring of rough area.</li>
            </ol>

            <p>Its accuracy is generally less than spirit levelling, because vertical angle and refraction affect the result.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                जहां staff ले जाना मुश्किल,<br>
                वहां angle और distance से height
            </div>
        `
    },
    {
        question: `5. How is the elevation of a point determined by trigonometrical levelling? Solve a numerical with the formula.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><u><b>Method:</b></u></p>
            <ol>
                <li>Set theodolite or total station at known station A and measure height of instrument.</li>
                <li>Keep target or staff at point B and note height of target.</li>
                <li>Measure horizontal distance D between A and B.</li>
                <li>Measure vertical angle alpha to target. Take face left and face right readings and use mean angle.</li>
                <li>Calculate RL of B by formula.</li>
            </ol>

            <p><b><u>Formula:</u></b><br>
            <b>RL of B = RL of A + h.i. + D tan alpha - h.t.</b><br>
            Where h.i. = height of instrument, h.t. = height of target.</p>

            <p><b><u>Numerical:</u></b><br>
            RL of A = 100.000 m<br>
            Height of instrument = 1.450 m<br>
            Horizontal distance D = 80.000 m<br>
            Vertical angle of elevation = 6 degrees 30 minutes<br>
            Height of target = 1.500 m<br><br>

            D tan alpha = 80 x tan(6 degrees 30 minutes)<br>
            = 80 x 0.113936 = 9.115 m<br><br>

            RL of B = 100.000 + 1.450 + 9.115 - 1.500<br>
            RL of B = <b>109.065 m</b></p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                RL of B = RL of A + h.i.<br>
                + D tan alpha - h.t.
            </div>
        `
    },
    {
        question: `6. What precautions should be taken while establishing an underground bench mark?`,
        answer: `
            <ol>
                <li>Bench mark should be fixed in solid rock, concrete or permanent wall, not in loose strata.</li>
                <li>It should be away from traffic, water, blasting and future excavation.</li>
                <li>It should not be fixed in floor where muck, water or track may disturb it.</li>
                <li>At least two underground bench marks should be established for checking.</li>
                <li>Surface bench mark RL should be checked before transfer.</li>
                <li>Winding should be stopped and shaft should be clear during tape observation. Proper communication and safety should be maintained.</li>
                <li>Calibrated steel tape should be used and corrections for temperature, tension and standardization should be applied.</li>
                <li>Tape should hang free and vertical. It should not touch shaft side, guides or cage.</li>
                <li>Surface and underground readings should be taken simultaneously.</li>
                <li>Observation should be repeated and mean value should be taken.</li>
                <li>Level bubble should be in centre and staff should be held vertical.</li>
                <li>RL, date, place and description of bench mark should be recorded and point should be painted and protected.</li>
                <li>Bench mark should be checked from time to time for movement or subsidence.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                पक्की जगह, दो bench mark,<br>
                simultaneous reading और repeat check
            </div>
        `
    },
    {
        question: `7. What errors occur while measuring depth in a shaft?`,
        answer: `
            <ol>
                <li><b>Tape standardization error:</b> Tape length is not correct.</li>
                <li><b>Temperature error:</b> Tape expands or contracts because temperature at surface and underground is different.</li>
                <li><b>Tension and stretch error:</b> Tape stretches due to weight and its own weight.</li>
                <li><b>Tape not vertical:</b> Tape touches shaft side, guides or cage, so measured length becomes more than vertical depth.</li>
                <li><b>Swinging error:</b> Tape or plumb wire swings due to air current and cage movement.</li>
                <li><b>Simultaneous reading error:</b> Surface and underground readings are not taken at same time while tape is moving.</li>
                <li><b>Instrument error:</b> Bubble not in centre, collimation error and parallax in level.</li>
                <li><b>Staff error:</b> Staff is not held vertical on bench mark.</li>
                <li><b>Datum error:</b> Wrong surface point or shaft collar point is taken as reference.</li>
                <li><b>Tape damage error:</b> Kink, joint, rust or wrong graduation in tape.</li>
                <li><b>Rope error:</b> In depth indicator method, rope stretches and slips on drum.</li>
                <li><b>Reading and recording error:</b> Wrong reading, booking or calculation.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Tape का गरम-ठंडा होना, खिंचाव,<br>
                हिलना और टकराना ही main error है
            </div>
        `
    },
        {
        question: `8. What is a contour? Explain the terms used in contouring: contour interval, horizontal equivalent, and contour gradient.`,
        answer: `
            <p><b>Diagram:</b></p>
            <br>
            <img src="img/contour.jpg" width="320" height="150">
            <br>
            <p>Contour is an imaginary line joining points of equal elevation above datum. Datum may be mean sea level or an assumed datum. The process of locating and drawing contours on plan is called contouring. Contours show height, shape and slope of ground.</p>

            <ol>
                <li><b>Contour interval:</b> It is the vertical distance between two consecutive contour lines. It remains constant for one map. Example: 1 m, 2 m or 5 m. Small interval is used for flat ground and detailed work. Large interval is used for hilly ground and small scale map.</li>
                <li><b>Horizontal equivalent:</b> It is the horizontal distance between two consecutive contour lines on ground. It is not constant. It is small on steep slope and large on gentle slope.</li>
                <li><b>Contour gradient:</b> It is a line on ground surface which maintains a constant inclination or gradient. It is used for fixing alignment of road, railway, canal and pipeline at a given gradient.</li>
            </ol>

            <p><b>Gradient = Contour interval / Horizontal equivalent</b></p>

            <p>If gradient is 1 in N and contour interval is h, then horizontal distance between points on two successive contours along the alignment = <b>N x h</b>.<br>
            Example: Contour interval = 2 m and gradient = 1 in 50, then distance = 50 x 2 = 100 m.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Contour interval = ऊपर-नीचे की दूरी<br>
                Horizontal equivalent = आगे-पीछे की दूरी<br>
                Contour gradient = fix ढलान वाली line
            </div>
        `
    },
    {
        question: `9. Write the characteristics of contours.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><b>Diagram:</b></p>
            <br>
            <img src="img/contours.jpg" width="250" height="350">
            <br>

            <ol>
                <li>Every contour is a closed curve. It closes within the map or outside the map. It does not end suddenly.</li>
                <li>All points on one contour have the same reduced level.</li>
                <li>Contours of different elevations never cross each other, except in overhanging cliff or cave.</li>
                <li>Contours of different elevations never unite to form one line, except in vertical cliff.</li>
                <li>Closely spaced contours show steep slope.</li>
                <li>Widely spaced contours show gentle slope.</li>
                <li>Equally spaced contours show uniform slope.</li>
                <li>Straight, parallel and equally spaced contours show an inclined plane surface.</li>
                <li>Closed contours with higher values inside show a hill.</li>
                <li>Closed contours with lower values inside show a depression or pond.</li>
                <li>In valley, contours bend in V or U shape towards higher ground.</li>
                <li>In ridge, contours bend in V or U shape towards lower ground.</li>
                <li>Contours cross ridge line and valley line at right angle.</li>
                <li>Direction of steepest slope is at right angle to contour line.</li>
                <li>A contour line does not branch or split into two lines.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Contour band line है, cross नहीं करती<br>
                पास-पास = steep, दूर-दूर = gentle
            </div>
        `
    },
    {
        question: `10. Write the methods of contouring: Direct Method and Indirect Method.`,
        answer: `
            <p><b>Diagram:</b></p>
            <br>
            <img src="img/DIRECT METHOD.jpg" width="320" height="300">
            <br>

            <p><u><b>1. Direct method:</b></u></p>
            <p>In this method, points of required contour level are actually located on ground. Level instrument is set and height of instrument is found. Required staff reading is calculated as:</p>
            <p><b>Staff reading = H.I. - RL of contour</b></p>
            <p>Staff is moved on ground until this reading is obtained. Such points are pegged and their positions are surveyed by chain, compass, theodolite or total station. Points of same contour are joined by smooth curve. One contour is completed at a time.</p>
            <p>This method is accurate but slow and costly. It is used for small area and important work.</p>

            <p><b>Diagram:</b></p>
            <br>
            <img src="img/Indirect Method.jpg" width="330" height="280">
            <br>
            <p><u><b>2. Indirect method:</b></u></p>
            <p>In this method, spot levels of selected points are taken in field and contours are drawn in office by interpolation. It is fast, economical and commonly used.</p>
            <ol>
                <li><b>Square or grid method:</b> Area is divided into squares. RL of square corners and important points is taken. Contours are interpolated between points. It is used for small and fairly level area.</li>
                <li><b>Cross-section method:</b> A base line is fixed and cross-sections are taken at regular interval at right angle to base line. Levels are taken along sections. It is used for road, railway and canal.</li>
                <li><b>Radial or tacheometric method:</b> Points are observed on radial lines from instrument station. Distance and RL of points are found by tacheometry or total station. It is used for large and hilly area.</li>
            </ol>
            <p>Accuracy of indirect method depends on spacing of spot level points. Uniform slope is assumed between two points.</p>

            <p><b>Diagram:</b></p>
            <br>
            <img src="img/both Indirect & DIRECT.jpg" width="300" height="300">
            <br>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Direct = contour point ground पर खोजो<br>
                Indirect = spot level लो, office में contour बनाओ
            </div>
        `
    },
    {
        question: `***** 11. What is interpolation? How are contours drawn by the arithmetical method? Explain with a numerical.`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>Interpolation is the process of finding the position of a contour between two plotted points of known reduced levels. Uniform slope is assumed between the two points.</p>

            <p>In arithmetical method, distance of contour point from A is calculated by proportion:</p>

            <p><b>Distance from A = Distance AB x (RL of contour - RL of A) / (RL of B - RL of A)</b></p>

            <p><b><u>Numerical:</u></b><br>
            RL of A = 102.40 m<br>
            RL of B = 105.60 m<br>
            Distance AB = 40 m<br>
            Contour interval = 1 m<br>
            Contours between A and B are 103 m, 104 m and 105 m.<br>
            Difference of RL = 105.60 - 102.40 = 3.20 m</p>

            <p>Distance of 103 m contour from A<br>
            = 40 x (103.00 - 102.40) / 3.20<br>
            = 40 x 0.60 / 3.20 = <b>7.50 m</b></p>

            <p>Distance of 104 m contour from A<br>
            = 40 x (104.00 - 102.40) / 3.20<br>
            = 40 x 1.60 / 3.20 = <b>20.00 m</b></p>

            <p>Distance of 105 m contour from A<br>
            = 40 x (105.00 - 102.40) / 3.20<br>
            = 40 x 2.60 / 3.20 = <b>32.50 m</b></p>

            <p>These points are marked between A and B. Same process is done between other adjacent points. Points of same contour value are joined by smooth curve.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Distance from A = AB x<br>
                (Contour RL - A RL) / (B RL - A RL)
            </div>
        `
    },
    {
        question: `12. Write the uses of contours.`,
        answer: `
            <ol>
                <li>To know nature of ground, such as hill, valley, ridge, depression and slope.</li>
                <li>To find elevation of any point and gradient between two points from map.</li>
                <li>To know direction of drainage and flow of water.</li>
                <li>To select suitable site for building, dam, reservoir, plant, township, mine surface layout and overburden dump.</li>
                <li>To fix alignment of road, railway, canal, pipeline and haul road at suitable gradient.</li>
                <li>To draw longitudinal section and cross-section of ground.</li>
                <li>To find depth of cutting and filling.</li>
                <li>To calculate volume of earthwork and overburden.</li>
                <li>To find catchment area and capacity of reservoir.</li>
                <li>To plan drainage, bench, dump and surface working in mining area.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Map देखकर height, slope,<br>
                route, पानी और earthwork समझो
            </div>
        `
    },
    {
        question: `13. How is a contour plan of a given area prepared? Write the steps.`,
        answer: `
            <ol>
                <li><b>Reconnaissance:</b> Visit the area and decide purpose of plan, scale, contour interval, datum and bench mark.</li>
                <li><b>Control survey:</b> Fix boundary and control points by traverse or triangulation. Fix bench mark by levelling.</li>
                <li><b>Selection of method:</b> Select direct method or indirect method according to area and accuracy. In indirect method, lay grid squares, cross-sections or radial lines.</li>
                <li><b>Marking points:</b> Mark grid corners or section points. Take extra points at ridge, valley, drain, road, break of slope and other important places.</li>
                <li><b>Field levelling:</b> Take staff readings from bench mark and find RL of all points. Check closing error of levelling.</li>
                <li><b>Horizontal location:</b> Locate all points and features by chain, compass, theodolite or total station.</li>
                <li><b>Calculation:</b> Calculate spot levels of all points and check the field book.</li>
                <li><b>Plotting:</b> Plot control points, boundary, features and spot levels to selected scale. Show north direction.</li>
                <li><b>Interpolation:</b> Find contour points between adjacent spot levels by arithmetical or graphical method.</li>
                <li><b>Drawing contours:</b> Join points of same RL by smooth curves. Contours should not cross each other.</li>
                <li><b>Finishing:</b> Make every fifth contour thick as index contour and write its value. Write title, scale, contour interval, datum, north arrow, legend and date.</li>
                <li><b>Checking:</b> Check contour plan with ground features before final use.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                पहले control और spot level,<br>
                फिर plotting और interpolation,<br>
                last में contour join और label
            </div>
        `
    },
    {
        question: `14. How do you identify a ridge, valley, steep slope, and gentle slope from a contour map?`,
        answer: `
            <p><b>Diagram:</b></p>
            <br>
            <img src="img/14A.jpg" width="300" height="300">
            <br>
            <br>
            <img src="img/14B.jpg" width="300" height="300">
            <br>
            <br>
            <img src="img/14C.jpg" width="300" height="300">
            <br>

            <ol>
                <li><b>Ridge:</b> Ridge is long and narrow high ground. Contours form V or U shape and bend towards lower RL or downstream side. Water flows away from ridge on both sides.</li>
                <li><b>Valley:</b> Valley is low ground between hills. Contours form V or U shape and bend towards higher RL or upstream side. Stream or drain generally flows through middle of valley.</li>
                <li><b>Steep slope:</b> Contours are very close to each other. Horizontal equivalent is small and gradient is large.</li>
                <li><b>Gentle slope:</b> Contours are far apart from each other. Horizontal equivalent is large and gradient is small.</li>
            </ol>

            <p>Equally spaced contours show uniform slope.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                V ऊंचाई की तरफ = Valley<br>
                V निचाई की तरफ = Ridge<br>
                पास-पास = Steep, दूर-दूर = Gentle
            </div>
        `
    },
        {
        question: `15. How is reservoir capacity calculated? Explain the contour area method.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><b>Diagram:</b></p>
            
            <img src="img/Reservoir Capacity Calculated.jpg" height="300" width="300">
            <br>

            <p>Reservoir capacity is the volume of water stored up to full reservoir level. In contour area method, reservoir is divided into horizontal slices between successive contours. Volume of each slice is calculated and all slices are added.</p>

            <p><u><b>Method:</b></u></p>
            <ol>
                <li>Prepare contour plan of reservoir area.</li>
                <li>Fix full reservoir level and lowest contour level.</li>
                <li>Measure area enclosed by each contour up to dam axis by planimeter or computer.</li>
                <li>Write contour level and area in table. Contour interval is h.</li>
                <li>Calculate volume between two successive contours.</li>
                <li>Add volumes of all slices to get total capacity.</li>
            </ol>

            <p>Volume between two contours by trapezoidal formula:<br>
            <b>V = h x (A1 + A2) / 2</b></p>

            <p>Total volume by trapezoidal formula:<br>
            <b>V = h/2 [A1 + An + 2(A2 + A3 + ... + An-1)]</b></p>

            <p>Total volume by prismoidal formula, when number of contour areas is odd:<br>
            <b>V = h/3 [A1 + An + 4(A2 + A4 + ...) + 2(A3 + A5 + ...)]</b></p>

            <p><b><u>Example:</u></b><br>
            Contour interval h = 2 m<br>
            Area at 100 m contour = 2000 sq.m<br>
            Area at 102 m contour = 5000 sq.m<br>
            Area at 104 m contour = 9000 sq.m<br>
            Area at 106 m contour = 14000 sq.m<br>
            Area at 108 m contour = 20000 sq.m</p>

            <p>Volume 100 to 102 m = 2 x (2000 + 5000) / 2 = 7000 cu.m<br>
            Volume 102 to 104 m = 2 x (5000 + 9000) / 2 = 14000 cu.m<br>
            Volume 104 to 106 m = 2 x (9000 + 14000) / 2 = 23000 cu.m<br>
            Volume 106 to 108 m = 2 x (14000 + 20000) / 2 = 34000 cu.m<br>
            Total capacity between 100 m and 108 m<br>
            = 7000 + 14000 + 23000 + 34000<br>
            = <b>78000 cu.m</b></p>

            <p>Volume below lowest contour, if any, is calculated separately and added.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                हर contour का area नापो,<br>
                slice का volume निकालो,<br>
                सब slice जोड़ दो
            </div>
        `
    },
    {
        question: `16. How is the area of an irregular figure calculated using the Trapezoidal Rule? Solve a numerical with the formula.`,
        answer: `
            <p><b>Diagram:</b></p>
            <img src="img/Trapezoidal Rule.jpg" width="320" height="280">
            <br>

            <p>In trapezoidal rule, a base line is fixed along irregular figure. Base line is divided into equal intervals d. Ordinates or offsets O1, O2, O3 ... On are measured at right angle to base line up to irregular boundary. Boundary between two ordinates is assumed straight, so each strip becomes a trapezium.</p>

            <p><b><u>Formula:</u></b><br>
            <b>Area = d/2 [(O1 + On) + 2(O2 + O3 + ... + On-1)]</b><br>
            Where d = common distance between ordinates.</p>

            <p><b><u>Numerical:</u></b><br>
            Ordinates at 10 m interval are:<br>
            O1 = 4 m, O2 = 6 m, O3 = 8 m, O4 = 7 m, O5 = 9 m, O6 = 6 m, O7 = 4 m<br>
            d = 10 m</p>

            <p>Area = 10/2 [(4 + 4) + 2(6 + 8 + 7 + 9 + 6)]<br>
            = 5 [8 + 2 x 36]<br>
            = 5 [8 + 72]<br>
            = 5 x 80<br>
            = <b>400 sq.m</b></p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                पहला + आखिरी, बीच वालों का double,<br>
                फिर d/2 से multiply
            </div>
        `
    },
    {
        question: `17. How is the area of an irregular figure calculated using Simpson's Rule? Solve a numerical with the formula.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><b>Diagram:</b></p>
            <img src="img/Simpson's Rule.jpg" width="320" height="290">
            <br>

            <p>In Simpson's rule, base line is divided into equal intervals d and ordinates are measured at right angle to base line. Boundary between ordinates is assumed as parabolic arc. Therefore it gives better result for curved boundary.</p>

            <p>This rule is applicable only when number of strips is even, that is number of ordinates is odd.</p>

            <p><b><u>Formula:</u></b><br>
            <b>Area = d/3 [(O1 + On) + 4(O2 + O4 + O6 + ...) + 2(O3 + O5 + O7 + ...)]</b><br>
            Where d = common distance between ordinates.<br>
            Even ordinates are multiplied by 4 and odd intermediate ordinates are multiplied by 2.</p>

            <p><b><u>Numerical:</u></b><br>
            Ordinates at 10 m interval are:<br>
            O1 = 4 m, O2 = 6 m, O3 = 8 m, O4 = 7 m, O5 = 9 m, O6 = 6 m, O7 = 4 m<br>
            Number of ordinates = 7, number of strips = 6, so Simpson's rule can be applied.<br>
            d = 10 m</p>

            <p>Area = 10/3 [(4 + 4) + 4(6 + 7 + 6) + 2(8 + 9)]<br>
            = 10/3 [8 + 4 x 19 + 2 x 17]<br>
            = 10/3 [8 + 76 + 34]<br>
            = 10/3 x 118<br>
            = <b>393.33 sq.m</b></p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                पहला + आखिरी, even ordinate x 4,<br>
                odd ordinate x 2, फिर d/3 से multiply
            </div>
        `
    },
    {
        question: `18. Compare the Trapezoidal Rule and Simpson's Rule. When is each rule used?<span class="corner-blink">V.V.I</span>`,
        answer: `
            <ol>
                <li><b>Boundary assumption:</b> In trapezoidal rule boundary between ordinates is assumed straight. In Simpson's rule boundary is assumed parabolic arc.</li>
                <li><b>Formula:</b> Trapezoidal rule uses d/2. Simpson's rule uses d/3.</li>
                <li><b>Number of strips:</b> Trapezoidal rule can be used for any number of strips. Simpson's rule needs even number of strips, that is odd number of ordinates.</li>
                <li><b>Accuracy:</b> Trapezoidal rule is less accurate for curved boundary. Simpson's rule is more accurate for curved boundary.</li>
                <li><b>Calculation:</b> Trapezoidal rule calculation is simple. Simpson's rule calculation is a little more lengthy.</li>
                <li><b>Use of trapezoidal rule:</b> It is used for general irregular figure, earthwork section and when number of strips is odd.</li>
                <li><b>Use of Simpson's rule:</b> It is used for curved boundary like river bank, reservoir boundary, curved road side and irregular cross-section.</li>
            </ol>

            <p>If number of strips is odd, Simpson's rule is applied up to second last ordinate and last strip area is calculated by trapezoidal rule.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Trapezoidal = सब पर चले<br>
                Simpson = curve पर best, पर even strip चाहिए
            </div>
        `
    },
    {
        question: `19. How is the volume of an irregular solid calculated using the Trapezoidal Rule?`,
        answer: `
            <p><b>Diagram:</b></p>
            <img src="img/Trapezoidal Rule.jpg" width="320" height="290">
            <br>

            <p>Volume of irregular solid like earthwork, overburden dump, stockpile and reservoir is calculated by taking cross-sections at equal distance. Area of each cross-section is calculated first. Then volume between sections is found by trapezoidal rule. It is also called average end area method.</p>

            <p>Volume between two sections:<br>
            <b>V = d x (A1 + A2) / 2</b><br>
            Where A1 and A2 are areas of two end sections and d is distance between them.</p>

            <p>Total volume for many sections at equal distance d:<br>
            <b>V = d/2 [A1 + An + 2(A2 + A3 + ... + An-1)]</b></p>

            <p><u><b>Method:</b></u></p>
            <ol>
                <li>Take cross-sections at equal interval along length of solid.</li>
                <li>Calculate area of each section by trapezoidal rule, Simpson's rule or planimeter.</li>
                <li>Apply trapezoidal formula for volume.</li>
                <li>For contour method, A1, A2 ... are contour areas and d is contour interval.</li>
            </ol>

            <p><b>Example:</b> A1 = 20 sq.m, A2 = 32 sq.m and d = 10 m<br>
            V = 10 x (20 + 32) / 2 = <b>260 cu.m</b></p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                दोनों end area का average<br>
                x उनके बीच की दूरी = Volume
            </div>
        `
    },
    {
        question: `20. How is volume calculated using the Prismoidal Rule? Solve a numerical with the formula.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><b>Diagram:</b></p>
            <img src="img/Prismoidal Rule.jpg" width="320" height="290">
            
            <br>
            <p>Prismoidal rule is used for volume of irregular solid when cross-sectional areas are known at equal interval. It is more accurate than trapezoidal rule because mid-section area is also used.</p>

            <p>For one prismoid of length L, end areas A1 and A2 and mid-section area Am:<br>
            <b>V = L/6 [A1 + 4Am + A2]</b></p>

            <p>For many sections at equal distance d, when number of sections is odd:<br>
            <b>V = d/3 [(A1 + An) + 4(A2 + A4 + ...) + 2(A3 + A5 + ...)]</b><br>
            Even sections are multiplied by 4 and odd intermediate sections are multiplied by 2.</p>

            <p><b><u>Numerical:</u></b><br>
            Cross-sectional areas at 10 m interval are:<br>
            A1 = 20 sq.m, A2 = 32 sq.m, A3 = 40 sq.m, A4 = 36 sq.m, A5 = 24 sq.m<br>
            d = 10 m<br>
            Number of sections = 5, so prismoidal rule can be applied.</p>

            <p>V = 10/3 [(20 + 24) + 4(32 + 36) + 2(40)]<br>
            = 10/3 [44 + 4 x 68 + 80]<br>
            = 10/3 [44 + 272 + 80]<br>
            = 10/3 x 396<br>
            = <b>1320 cu.m</b></p>

            <p>If number of sections is even, prismoidal rule is applied up to second last section and last part is calculated by trapezoidal rule.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                तीन section में 1 - 4 - 1 pattern<br>
                Series में even section x 4, odd section x 2
            </div>
        `
    },
    {
        question: `21. What is a survey office? What is its layout, and what is kept in it?`,
        answer: `
            <p><b>Diagram:</b></p>
            <img src="img/survey office.jpg" width="320" height="280"><br>

            <p>Survey office is the office where survey field data is calculated, plans and sections are prepared and updated, records are stored and survey instruments are issued and maintained. In a mine, it is a very important office because mine plans are statutory records.</p>

            <p><u><b>Layout of survey office:</b></u></p>
            <ol>
                <li><b>Surveyor cabin:</b> Separate cabin for surveyor for checking plans and discussion.</li>
                <li><b>Drawing and computer hall:</b> Big hall with drawing tables, computer tables, good light and ventilation. It should be dust free.</li>
                <li><b>Plan and record room:</b> For keeping plans flat in plan chest and records in almirah.</li>
                <li><b>Instrument store:</b> Separate lockable room or almirah with shelves for instruments.</li>
                <li><b>Printing corner:</b> Printer, plotter and scanner are kept here.</li>
                <li><b>Staff seating and calculation table:</b> For survey staff, draftsman and checking work.</li>
                <li><b>Stationery and general store:</b> For drawing sheets, files, registers and small materials.</li>
            </ol>

            <p><u><b>Things kept in survey office:</b></u></p>
            <ol>
                <li><b>Plans and sections:</b> Lease plan, surface plan, underground working plan, geological plan, ventilation plan, water danger plan, contour plan and sections. Plans are serially numbered and stored flat.</li>
                <li><b>Records:</b> Field books, level books, calculation registers, coordinate and bench mark list, plan index, instrument register and survey reports.</li>
                <li><b>Instruments:</b> Total station, theodolite, level, compass, chain, tape, staff, ranging rod, prism, tripod, GPS and planimeter.</li>
                <li><b>Drawing materials:</b> Drawing board, drawing table, scale, protractor, set square, drawing sheet, tracing film and pens.</li>
                <li><b>Computer items:</b> Computer, survey software, printer, plotter, scanner and backup hard disk.</li>
                <li><b>Furniture:</b> Plan chest, almirah, racks, tables and chairs.</li>
                <li><b>Other items:</b> Calibration certificates, PPE like helmet and boots, first aid box and fire extinguisher.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Survey office = Plan + Record<br>
                + Instrument + Drawing + Computer
            </div>
        `
    },
        {
        question: `22. Write the various methods of plotting a survey.`,
        answer: `
            

            <ol>
                <li><b>By chain lines and triangles:</b> Base line, tie lines and check lines are plotted to scale. Stations are fixed by intersecting arcs of measured lengths. This method is used in chain survey.</li>
                <li><b>By offsets:</b> Chain line is plotted first. Details are plotted by perpendicular or oblique offsets measured from chain line.</li>
                <li><b>By parallel meridian through each station:</b> Meridian line is drawn through every station. Bearing of each line is plotted by protractor and length is marked to scale. It is used in compass traverse.</li>
                <li><b>By included angles:</b> First line is plotted. At each station, included angle is plotted by protractor and next line length is marked.</li>
                <li><b>By central meridian or paper protractor method:</b> One meridian is drawn at centre of paper. Bearings are marked on it and directions are transferred to stations by parallel ruler.</li>
                <li><b>By rectangular coordinates:</b> Latitude and departure of lines are calculated. Independent coordinates of stations are plotted on grid. This is the most accurate method.</li>
                <li><b>By tangent method:</b> Angle is plotted by tangent length. Tangent length = R x tan(angle), where R is selected radius. It is accurate for small angles.</li>
                <li><b>By chord method:</b> Angle is plotted by chord length. Chord = 2R x sin(angle/2). Arc and chord intersection gives direction of line.</li>
                <li><b>By radiation and intersection:</b> Details are plotted from station by direction and distance, or by intersecting rays from two stations. It is used in plane table survey.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Protractor = simple method<br>
                Coordinates = सबसे accurate method
            </div>
        `
    },
    {
        question: ` 23. Write the methods of enlarging and reducing plans.`,
        answer: `
           
            <p>Enlarging means making plan copy bigger and reducing means making plan copy smaller, without changing shape and proportion.</p>

            <ol>
                <li><b>Method of squares:</b> Original plan is divided into small squares. New paper is divided into same number of bigger squares for enlarging or smaller squares for reducing. Details are copied square by square.</li>
                <li><b>By proportional compass:</b> Compass is set to required ratio. Distance taken from original plan is transferred to new plan in enlarged or reduced size.</li>
                <li><b>By pantograph:</b> Tracing point is moved on original plan and pencil draws enlarged or reduced copy automatically.</li>
                <li><b>By eidograph:</b> It works like pantograph but is more steady and accurate. Ratio is set on graduated bars.</li>
                <li><b>By camera lucida and photographic process:</b> Image of plan is projected on paper or photographic sheet at required scale and copy is traced or printed.</li>
                <li><b>By replotting coordinates:</b> Coordinates of points are multiplied by scale ratio and plan is plotted again to new scale.</li>
                <li><b>By computer:</b> Plan is scanned or drawn in CAD/GIS software and printed at required scale.</li>
            </ol>

            <p>If length is enlarged 2 times, area becomes 4 times. If length is reduced to half, area becomes one-fourth. Scale bar should be checked after copying.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Squares = हाथ से copy<br>
                Pantograph/Eidograph = instrument से copy<br>
                Computer = scan करके scale change
            </div>
        `
    },
    {
        question: `24. What is a planimeter? Write the names and functions of its parts.`,
        answer: `
            <p><b>Diagram:</b></p>
            <img src="img/planimeter.jpg" width="320" height="280"><br>

            <p>Planimeter is a mechanical instrument used for measuring area of irregular figure drawn on plan. Tracing point is moved round boundary of figure and area is obtained from wheel reading. Polar planimeter is commonly used.</p>

            <p><u><b>Parts and functions:</b></u></p>
            <ol>
                <li><b>Anchor or pole weight:</b> Heavy block with needle point below it. It fixes instrument at one point on plan.</li>
                <li><b>Anchor arm or pole arm:</b> It connects anchor with integrating unit.</li>
                <li><b>Tracing arm:</b> Adjustable arm which carries tracing point. Its length is set according to scale of plan.</li>
                <li><b>Tracing point:</b> Needle or optical point moved exactly on boundary of figure.</li>
                <li><b>Hinge or pivot joint:</b> It joins anchor arm and tracing arm and allows arms to rotate.</li>
                <li><b>Integrating unit:</b> It carries measuring wheel, dial and vernier.</li>
                <li><b>Measuring wheel:</b> It rolls on paper during tracing. Its rotation is proportional to area.</li>
                <li><b>Dial:</b> It counts complete revolutions of measuring wheel.</li>
                <li><b>Vernier:</b> It reads fraction part of wheel revolution accurately.</li>
                <li><b>Index mark:</b> Reference mark for reading dial and vernier.</li>
                <li><b>Clamp:</b> It fixes tracing arm at required length.</li>
                <li><b>Tangent screw:</b> It adjusts tracing arm length finely and exactly.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Anchor fix, tracing point boundary पर,<br>
                wheel area count करता है
            </div>
        `
    },
    {
        question: `25. How is the area of an irregular figure calculated using a planimeter? Explain the formula.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><b>Diagram:</b></p>
            <img src="img/planimeter.jpg" width="320" height="280"><br>

            <p><u><b>Method:</b></u></p>
            <ol>
                <li>Keep plan flat on drawing board.</li>
                <li>Set tracing arm length according to scale of plan from table given with instrument.</li>
                <li>Fix anchor point outside figure for small area and inside figure for large area. Tracing point should reach every part of boundary.</li>
                <li>Keep tracing point on a marked starting point on boundary.</li>
                <li>Note initial reading from dial, wheel and vernier.</li>
                <li>Move tracing point slowly clockwise exactly on boundary and return to starting point.</li>
                <li>Count number of times zero of dial crosses index mark. This is N.</li>
                <li>Note final reading. Repeat tracing two or three times and take mean area.</li>
            </ol>

            <p><b><u>Formula:</u></b><br>
            <b>Area = M (FR - IR + 10N + C)</b></p>

            <p>Where,<br>
            FR = Final reading<br>
            IR = Initial reading<br>
            N = Number of complete revolutions of dial. It is positive for clockwise crossing and negative for anticlockwise crossing.<br>
            M = Multiplying constant. It depends on scale of plan and tracing arm length.<br>
            C = Instrument constant. It is added only when anchor point is placed inside figure. When anchor is outside, C = 0.</p>

            <p><b><u>Example:</u></b><br>
            M = 100 sq.m, IR = 2.345, FR = 5.678, N = 1, C = 0<br>
            Area = 100 (5.678 - 2.345 + 10 x 1 + 0)<br>
            = 100 x 13.333<br>
            = <b>1333.30 sq.m</b></p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Area = M (Final - Initial + 10N + C)<br>
                C सिर्फ anchor अंदर हो तब
            </div>
        `
    },
    {
        question: `26. What is an eidograph? What is its use?`,
        answer: `
            <p><b>Diagram:</b></p>
            <img src="img/Eidograph.jpg" width="320" height="280"><br>

            <p>Eidograph is a mechanical drawing instrument used for copying a plan or map to enlarged, reduced or same scale without changing its shape.</p>

            <p>It consists of three graduated bars. Central beam is supported on fulcrum at centre. Two lighter side bars are attached at ends of central beam. Tracing point is at end of one side bar and pencil is at diagonally opposite end of other side bar. Pulleys and bands keep side bars parallel.</p>

            <p><u><b>Use:</b></u></p>
            <ol>
                <li>Required ratio is set on graduated bars.</li>
                <li>Original plan is kept below tracing point and blank paper below pencil.</li>
                <li>Tracing point is moved over lines of original plan.</li>
                <li>Pencil automatically draws enlarged or reduced copy.</li>
                <li>It is used for changing scale of mine plan, map and drawing.</li>
            </ol>

            <p>Eidograph is more steady and accurate than pantograph.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Eidograph में बीच में fulcrum,<br>
                एक तरफ tracer, दूसरी तरफ pencil
            </div>
        `
    },
    {
        question: `27. What is a pantograph? What is its use? How does it differ from an eidograph?`,
        answer: `
            <p><b>Diagram:</b></p>
            <img src="img/pantograph.png" width="320" height="280"><br>

            <p>Pantograph is a mechanical instrument used for copying a plan or drawing to enlarged, reduced or same scale. It consists of four bars jointed to form a parallelogram. Fulcrum is fixed at one point. Tracing point and pencil point remain in one straight line with fulcrum and their distance ratio remains constant.</p>

            <p><u><b>Use:</b></u></p>
            <ol>
                <li>Set required ratio by sliding joints on graduated bars.</li>
                <li>Fix fulcrum on drawing board.</li>
                <li>Keep original plan below tracing point and blank paper below pencil.</li>
                <li>Move tracing point over original lines. Pencil draws copy automatically.</li>
                <li>By interchanging tracing point and pencil, enlarging can be changed to reducing.</li>
            </ol>

            <p><u><b>Difference between pantograph and eidograph:</b></u></p>
            <ol>
                <li>Pantograph has four bars forming parallelogram. Eidograph has three graduated bars.</li>
                <li>In pantograph fulcrum is at one end or corner. In eidograph fulcrum is near centre of central beam.</li>
                <li>Pantograph has more joints and supports, so it is less steady. Eidograph is more steady.</li>
                <li>Pantograph is simple and common. Eidograph is more accurate.</li>
                <li>Both instruments are used for same purpose, enlarging and reducing plans.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Pantograph = चार bar, parallelogram<br>
                Eidograph = तीन bar, ज्यादा steady
            </div>
        `
    },
    {
        question: `28. Study of the planimeter, eidograph, and pantograph: how are their diagrams and uses asked in exams?`,
        answer: `
            <p>In exam, these instruments are generally asked in following ways:</p>
            <ol>
                <li>Identify the instrument and write its use.</li>
                <li>Draw neat labelled diagram.</li>
                <li>Write names and functions of parts.</li>
                <li>Explain working method or formula.</li>
                <li>Write difference between eidograph and pantograph.</li>
                <li>In practical viva, precautions and ratio setting are asked.</li>
            </ol>

            <p><u><b>1. Planimeter:</b></u></p>
            <p>Diagram में anchor, anchor arm, hinge, tracing arm, tracing point, measuring wheel, dial, vernier और irregular figure की boundary label करनी चाहिए।<br>
            Use: Area of irregular figure on plan.<br>
            Formula: <b>Area = M (FR - IR + 10N + C)</b><br>
            Viva point: C is used only when anchor is inside figure.</p>

            <p><u><b>2. Eidograph:</b></u></p>
            <p>Diagram में central beam, fulcrum, two side bars, tracing point, pencil point और ratio graduation label करनी चाहिए।<br>
            Use: Enlarging and reducing plan accurately.<br>
            Viva point: It is more steady than pantograph.</p>

            <p><u><b>3. Pantograph:</b></u></p>
            <p>Diagram में four bars, parallelogram, fulcrum, tracing point और pencil point label करने चाहिए। Fulcrum, tracing point और pencil एक straight line में दिखाने चाहिए।<br>
            Use: Enlarging, reducing and copying plan.<br>
            Viva point: It works on parallelogram and similar triangle principle.</p>

            <p><u><b>Diagram drawing tips:</b></u></p>
            <ol>
                <li>Draw diagram with pencil, neat and big.</li>
                <li>Write labels on one side with leader lines.</li>
                <li>Write title below diagram.</li>
                <li>Show movement direction by small arrow where needed.</li>
                <li>Do not shade diagram heavily.</li>
                <li>After diagram, write use in first line, then parts or working.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Diagram label + Use + Formula/Difference<br>
                यही तीन चीज full marks देती है
            </div>
        `
    }


];