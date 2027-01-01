declare interface IEJAugustNote
 extends IPart<IEJAugustNotes, IPartAny>,
 IAppDetails {

 // Parts.
 /** The content of the note. */
 readonly "note.html": string
 /** The full date and reading time description line for the note. */
 readonly "credit.html": string
 /** Creates the elements necessary for some cheesy confetti effects. */
 readonly "confetti.html": string
 /** The full display title and subtitle for the note. */
 readonly "heading.html": string
 /** A card that can be used to display and link to the note. */
 readonly "card.html": string
 /** A topic which can be used to categorize the note. */
 readonly "topic": string
 /** An optional tagline appearing as a subheading below the note's title. */
 readonly "subtitle"?: string
 /** The timestamp of the last time the note was edited. */
 readonly "editTimestamp"?: string
 /** A unix timestamps as a human-readable date, generated from the note's label, for consistent date formats across the notebook. */
 readonly niceDate: string

 // Properties.
 /** A real number representing the estimated number of minutes that it might take the average person to read the note. */
 readonly readingLength: number
}

/** The currently active note for ejaugust. */
declare const thisNote: IEJAugustNote