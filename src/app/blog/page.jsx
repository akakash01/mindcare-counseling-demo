'use client'
import React, { useState } from "react";

const blogs = [
  {
    id: 1,
    title: "It’s Okay If You Don’t Feel Like Talking Right Now",
    description:
      "Feeling distant, quiet, and emotionally drained isn’t weakness — it’s emotional exhaustion. Sometimes you just need space, gentleness, and time to breathe. This isn’t about fixing yourself. It’s about allowing yourself to pause, rest, and heal — in silence, without guilt.",
    content: `I Don’t Feel Like Talking to Anyone Anymore — And Maybe That’s Okay
Some days, you just… don’t want to talk.
Not to your friends. Not to your parents. Not even to the people you love.

You stare at your phone when it rings.
You see texts and leave them unopened.
Not because you're angry. Not because you're rude.
But because you just can’t.

It’s hard to explain, right?
You wish people would understand that it’s not personal.
You’re just tired — not the kind of tired that sleep fixes.
It’s like your brain has too many tabs open, and all of them are stuck.

This feeling has a name, by the way.
Emotional exhaustion.

So what is this thing that makes you feel so distant from the world?
It’s when your mind and heart are worn out.
From overthinking. From keeping up with expectations.
From showing up every day like everything’s fine when deep down, you’re struggling.

You’ve probably felt this before:

You're with people, but you feel alone.

You cancel plans because even getting dressed feels like too much.

You’re not even sure what you're feeling — you're just… blank.

And when someone says, “Why are you so quiet lately?” you don’t even know what to say.

It’s not that you don’t want connection.
It’s just that you're too drained to keep performing for it.

Why does this happen?
Sometimes, it's stress.
Sometimes, it's pain you never talked about.
Sometimes, it’s just everything piling up, and suddenly the weight of being “okay” becomes too heavy.

And sometimes — no specific reason. Just a slow leak in your energy tank that finally hit empty.

Here’s the thing: you’re not broken.
You’ve just been strong for too long without enough space to fall apart.

What can you do?
Let’s not talk about “fixing” anything.
Let’s talk about softening what’s hard.

Allow the silence
You don’t have to explain yourself. If you need space, take it. The right people won’t punish you for it.

Let it out somewhere
You don’t have to write a perfect journal. Even scribbles help. Angry rants. Sad lines. Confused thoughts. Get them out.

Talk to someone who doesn’t need you to be “okay”
Not for advice. Just to be with you in whatever state you’re in.
Someone who lets you be quiet and still stays.

Stop trying to be your “normal” self
That version of you isn’t gone. It’s just resting.

One last thing
If you’ve been feeling like this lately — pulling away, shutting down, disappearing from conversations — it’s okay.
Really, it is.

This isn’t weakness.
It’s not failure.
It’s a signal.

A quiet one. A real one. One that says:

“I need time. I need gentleness. I need room to breathe without pretending.”

You don’t need to bounce back today. Or tomorrow.
But slowly, at your own pace — find your way back to conversations that feel real.
Not loud, not forced — just honest.

And when you're ready, talk to someone who actually listens.
Whether it’s a counselor, a friend, or someone who doesn’t try to fix you.
Someone who just says,

“Yeah, I get that. Let’s sit with it for a while.”

Because sometimes, that’s all we really need.

Your silence has meaning. And your voice will return — when you’re ready.`,
    image: "/blog1.jpeg",
    date: "July 2025",
    tags: ["Health", "Mind", "Wellness"],
  },
  {
    id: 2,
    title: "The Worst Part of Letting Go Is Not Knowing If They Miss You Too”",
    description:
      "Here’s the blog I wrote for that: \n The Worst Part of Letting Go Is Not Knowing If They Miss You Too.",
    content: `
Letting go isn’t the hardest part. It’s the silence that follows. It’s the late-night thoughts where your mind wonders — Do they think about me? Do they feel this emptiness too?

We often carry the weight of unspoken emotions, not because we want to hold on, but because we never got answers. When someone mattered so much and suddenly they’re just… gone, the mind doesn’t accept it easily. We scroll through old pictures, type and delete messages, trying to resist the urge to ask: “Do you miss me too?”

What hurts is not the breakup or the distance — it’s the uncertainty. The “what ifs” and the “maybes.” It’s wanting to move on but being pulled back by the ghost of a connection that once felt unbreakable.

Letting go means accepting that you may never know if they miss you. It’s choosing peace over closure. It’s learning to love yourself enough to stop needing their answer.

You’re not alone in this. Many hearts silently wonder the same. At TrueTalk, we’re here to walk with you through those unanswered nights — to listen, to understand, and to help you find peace in letting go.`,
    image: "/blog2.jpeg",
    date: "July 2025",
    tags: ["Lifestyle", "Habits"],
  },
];

export default function BlogSection() {
  const [selectedBlog, setSelectedBlog] = useState(null);

  return (
    <div className="bg-background  py-12 min-h-screen transition">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-12">
          Latest Blogs & Insights
        </h2>

        {selectedBlog ? (
          <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md overflow-hidden transition">
            <img src={selectedBlog.image} alt={selectedBlog.title} className="w-full h-72 object-cover" />
            <div className="p-8">
              <h3 className="text-3xl font-bold mb-4 text-gray-800">{selectedBlog.title}</h3>
              <p className="text-sm text-gray-500 mb-6">{selectedBlog.date} &bull; {selectedBlog.tags.join(", ")}</p>
              <p className="text-gray-700 whitespace-pre-line leading-relaxed">{selectedBlog.content}</p>
              <button onClick={() => setSelectedBlog(null)} className="mt-8 inline-block bg-blue-600 text-white px-4 py-2 rounded">
                ← Back to Blogs
              </button>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {blogs.map((blog) => (
              <div key={blog.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
                <div className="h-56">
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{blog.title}</h3>
                  <p className="text-sm text-gray-500 mb-4">{blog.date} &bull; {blog.tags.join(", ")}</p>
                  <p className="text-gray-600 leading-relaxed mb-4">{blog.description}</p>
                  <button
                    onClick={() => setSelectedBlog(blog)}
                    className="text-blue-600 font-medium"
                  >
                    Read More →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
