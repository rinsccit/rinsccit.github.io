import uniqid from 'uniqid'
import './DigitalIdentity.css'

const platforms = [
  {
    name: 'YouTube',
    purpose: 'Learning and Entertainment',
    description:
      'I use YouTube to explore educational content, watch programming tutorials and for entertainment. It provides opportunities to learn new things beyond formal education.',
  },
  {
    name: 'LinkedIn',
    purpose: 'Professional Development',
    description:
      'LinkedIn is important for my professional identity. I use it to develop my professional presence, explore career opportunities and connect with people in the technology field.',
  },
  {
    name: 'Facebook',
    purpose: 'Personal Connections',
    description:
      'Facebook allows me to share selected photographs, personal updates and opinions. It is one of the spaces where I express parts of my personal life.',
  },
  {
    name: 'Discord',
    purpose: 'Communication and Communities',
    description:
      'Discord provides a space for communication and participation in online communities. It allows me to interact with others around shared interests.',
  },
]

// Set each value to an image file name placed in public/images to show a photo
const photos = {
  introduction: 'introduction.jpg',
  learning: 'WaitWell.png',
  platforms: 'socialmedia.png',
  privacy: 'privacy.jpeg',
}

const Photo = ({ file, label }) =>
  file ? (
    <img
      src={`${process.env.PUBLIC_URL}/images/${file}`}
      alt={label}
      className='identity__photo'
    />
  ) : (
    <div className='identity__photo identity__photo--empty'>
      Photo space: {label}
    </div>
  )

const DigitalIdentity = () => (
  <section className='section identity' id='digital-identity'>
    <h2 className='section__title'>My Digital Identity</h2>

    <div className='identity__block'>
      <h3 className='identity__title'>Introduction</h3>
      <Photo file={photos.introduction} label='Introduction' />
      <p className='identity__text'>
        My digital identity is shaped by my interests, experiences, values and
        the way I interact with technology. I use different online platforms
        for learning, communication, entertainment and professional
        development. Whether I am exploring programming tutorials, working on
        software projects, connecting with others or sharing personal updates,
        each activity represents a part of who I am.
      </p>
      <p className='identity__text'>
        However, my online presence does not tell my complete story. I value my
        privacy, believe in standing up for what is right and recognise that
        there is a person behind every profile. This page explores how my
        digital identity connects with my everyday life.
      </p>
    </div>

    <div className='identity__block'>
      <h3 className='identity__title'>A Curious Mind - Learning and Technology</h3>
      <Photo file={photos.learning} label='Learning and Technology' />
      <p className='identity__text'>
        Technology and continuous learning are important parts of my life. As a
        Bachelor of Applied Computer Science student, I use online resources to
        explore programming concepts, research technical questions and improve
        my problem-solving abilities.
      </p>
      <p className='identity__text'>
        My web and software projects are another part of this journey. For
        example, WaitWell reflects my interest in using technology to address
        practical problems. Working on projects allows me to apply what I
        learn, understand challenges and develop new skills.
      </p>
      <p className='identity__text'>
        For me, the digital world is not just a place to consume information.
        It is also a place to learn, experiment, create and improve.
      </p>
    </div>

    <div className='identity__block'>
      <h3 className='identity__title'>
        My Digital World - Different Platforms for Different Purposes
      </h3>
      <Photo file={photos.platforms} label='My Digital World' />
      <p className='identity__text'>
        I use different platforms for different reasons, and each one
        represents a different aspect of my digital life.
      </p>

      <div className='identity__platforms'>
        {platforms.map(({ name, purpose, description }) => (
          <div key={uniqid()} className='identity__platform'>
            <h4 className='identity__platform-name'>{name}</h4>
            <p className='identity__platform-purpose'>{purpose}</p>
            <p className='identity__text'>{description}</p>
          </div>
        ))}
      </div>

      <p className='identity__text'>
        Although I use these platforms for different purposes, together they
        represent different parts of my digital identity.
      </p>
    </div>

    <div className='identity__block'>
      <h3 className='identity__title'>Privacy and Personal Values</h3>
      <Photo file={photos.privacy} label='Privacy and Personal Values' />
      <p className='identity__text'>
        Privacy is an important part of how I manage my digital presence. I do
        not believe that being active online means sharing every detail of my
        personal life. I prefer to decide what information I share and what I
        keep private.
      </p>
      <p className='identity__text'>
        My digital identity also reflects my personal principles. I believe in
        standing up for what is right, even when it may involve disagreement.
        At the same time, I believe that opinions should be expressed
        thoughtfully and respectfully.
      </p>
      <p className='identity__text'>
        For me, having a digital presence means being responsible for what I
        communicate and how my actions may affect others.
      </p>
    </div>

    <div className='identity__block'>
      <h3 className='identity__title'>The Person Behind the Profile</h3>
      <p className='identity__text'>
        My digital identity and everyday identity are connected. My interest in
        technology, learning and problem-solving is present both online and
        offline. My professional goals and personal values also remain
        important regardless of the platform I use.
      </p>
      <p className='identity__text'>
        However, an online profile only presents selected information. It
        cannot fully communicate someone's personality, experiences,
        expressions or everyday responsibilities. A project screenshot may show
        what I have developed, but it cannot show all the effort and learning
        behind it.
      </p>
      <p className='identity__text'>
        I believe that an authentic digital identity does not require sharing
        everything. It should reflect genuine interests and values while
        respecting personal boundaries.
      </p>
    </div>

    <div className='identity__block'>
      <h3 className='identity__title'>Final Thoughts</h3>
      <p className='identity__text'>
        Creating this page has encouraged me to think more carefully about how
        I present myself online. I have realised that digital identity is
        shaped not only by the platforms I use but also by the choices I make
        about what I share, how I communicate and how I interact with others.
      </p>
      <p className='identity__text'>
        My digital identity is one part of a much larger person. Beyond the
        screen, I am still learning, developing my skills, exploring new
        opportunities and following the values that matter to me.
      </p>
    </div>
  </section>
)

export default DigitalIdentity
