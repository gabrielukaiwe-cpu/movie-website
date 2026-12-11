'use client'

import { useState } from 'react'
import { Avatar, Button, Input } from 'antd'
import { DislikeFilled, DislikeOutlined, LikeFilled, LikeOutlined } from '@ant-design/icons'
import { formatLongDate } from '@/lib/format'
import { useComments, type Comment } from '@/lib/comments'

type Vote = 'like' | 'dislike'

function newComment(name: string, text: string): Comment {
  return {
    id: crypto.randomUUID(),
    name: name.trim() || 'Guest',
    text: text.trim(),
    date: new Date().toISOString().slice(0, 10),
    likes: 0,
    dislikes: 0,
    vote: null,
    replies: [],
  }
}

function updateById(list: Comment[], id: string, change: (c: Comment) => Comment): Comment[] {
  return list.map((c) =>
    c.id === id ? change(c) : { ...c, replies: updateById(c.replies, id, change) },
  )
}

function applyVote(c: Comment, type: Vote): Comment {
  let { likes, dislikes } = c
  if (c.vote === 'like') likes--
  if (c.vote === 'dislike') dislikes--
  const vote = c.vote === type ? null : type
  if (vote === 'like') likes++
  if (vote === 'dislike') dislikes++
  return { ...c, likes, dislikes, vote }
}

function CommentItem({
  comment,
  onVote,
  onReply,
  isReply = false,
}: {
  comment: Comment
  onVote: (id: string, type: Vote) => void
  onReply: (id: string, text: string) => void
  isReply?: boolean
}) {
  const [replying, setReplying] = useState(false)
  const [replyText, setReplyText] = useState('')

  const submitReply = () => {
    if (!replyText.trim()) return
    onReply(comment.id, replyText)
    setReplyText('')
    setReplying(false)
  }

  return (
    <li className="flex gap-4">
      <Avatar
        size={isReply ? 36 : 48}
        className="shrink-0"
        style={{ backgroundColor: isReply ? '#333333' : '#FF0000' }}
      >
        {comment.name[0].toUpperCase()}
      </Avatar>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium">{comment.name}</p>
        <p className="text-xs text-white/50">{formatLongDate(comment.date)}</p>
        <p className="mt-2 break-words text-sm text-white/80">{comment.text}</p>

        <div className="mt-2 flex items-center gap-4 text-xs text-white/60">
          <button
            type="button"
            onClick={() => onVote(comment.id, 'like')}
            aria-pressed={comment.vote === 'like'}
            className="flex items-center gap-1 transition hover:text-white"
          >
            {comment.vote === 'like' ? <LikeFilled className="text-brand" /> : <LikeOutlined />}
            {comment.likes}
          </button>
          <button
            type="button"
            onClick={() => onVote(comment.id, 'dislike')}
            aria-pressed={comment.vote === 'dislike'}
            className="flex items-center gap-1 transition hover:text-white"
          >
            {comment.vote === 'dislike' ? <DislikeFilled className="text-brand" /> : <DislikeOutlined />}
            {comment.dislikes}
          </button>
          {!isReply && (
            <button
              type="button"
              onClick={() => setReplying((r) => !r)}
              className="transition hover:text-white"
            >
              Reply
            </button>
          )}
        </div>

        {replying && (
          <div className="mt-3 flex gap-2">
            <Input
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              onPressEnter={submitReply}
              placeholder="Write a reply..."
              maxLength={300}
            />
            <Button type="primary" onClick={submitReply} disabled={!replyText.trim()}>
              Reply
            </Button>
          </div>
        )}

        {comment.replies.length > 0 && (
          <ul className="mt-4 space-y-4">
            {comment.replies.map((r) => (
              <CommentItem key={r.id} comment={r} onVote={onVote} onReply={onReply} isReply />
            ))}
          </ul>
        )}
      </div>
    </li>
  )
}

export default function Comments({ storageKey }: { storageKey: string }) {
  const { comments, save } = useComments(storageKey)
  const [name, setName] = useState('')
  const [text, setText] = useState('')

  const post = () => {
    if (!text.trim()) return
    save([newComment(name, text), ...comments])
    setText('')
  }

  const vote = (id: string, type: Vote) =>
    save(updateById(comments, id, (c) => applyVote(c, type)))

  const reply = (id: string, replyText: string) =>
    save(
      updateById(comments, id, (c) => ({
        ...c,
        replies: [...c.replies, newComment(name, replyText)],
      })),
    )

  return (
    <section className="mt-12">
      <h2 className="mb-5 text-lg font-semibold md:text-xl">Comments ({comments.length})</h2>

      <div className="flex gap-4">
        <Avatar size={48} className="shrink-0" style={{ backgroundColor: '#333333' }}>
          {(name.trim()[0] ?? 'G').toUpperCase()}
        </Avatar>
        <div className="flex min-w-0 flex-1 flex-col items-start gap-3">
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name (optional)"
            maxLength={40}
            className="w-full sm:w-1/2"
          />
          <Input.TextArea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write your comments here..."
            autoSize={{ minRows: 2, maxRows: 6 }}
            maxLength={500}
            className="w-full"
          />
          <Button type="primary" onClick={post} disabled={!text.trim()}>
            Post comment
          </Button>
        </div>
      </div>

      {comments.length === 0 ? (
        <p className="mt-8 text-sm text-white/50">
          No comments yet. Be the first to share your thoughts!
        </p>
      ) : (
        <ul className="mt-8 space-y-6">
          {comments.map((c) => (
            <CommentItem key={c.id} comment={c} onVote={vote} onReply={reply} />
          ))}
        </ul>
      )}
    </section>
  )
}