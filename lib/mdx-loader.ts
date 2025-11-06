import fs from "fs"
import path from "path"
import matter from "gray-matter"

export interface EventMetadata {
  title: string
  date: string
  location: string
  thumbnail: string
}

export interface MemberMetadata {
  name: string
  role: string
  bio?: string
  contact?: string
}

export async function loadEventData(slug: string): Promise<{ data: EventMetadata; content: string } | null> {
  try {
    const filePath = path.join(process.cwd(), "dokumentasi", `${slug}.mdx`)
    const fileContent = fs.readFileSync(filePath, "utf-8")
    const { data, content } = matter(fileContent)
    return { data: data as EventMetadata, content }
  } catch (error) {
    console.error(`[v0] Error loading event data for ${slug}:`, error)
    return null
  }
}

export async function loadAllEvents(): Promise<(EventMetadata & { slug: string })[]> {
  try {
    const docsDir = path.join(process.cwd(), "dokumentasi")
    const files = fs.readdirSync(docsDir).filter((file) => file.endsWith(".mdx"))

    const events = files
      .map((file) => {
        const filePath = path.join(docsDir, file)
        const fileContent = fs.readFileSync(filePath, "utf-8")
        const { data } = matter(fileContent)
        return {
          slug: file.replace(".mdx", ""),
          ...(data as EventMetadata),
        }
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

    return events
  } catch (error) {
    console.error("[v0] Error loading events:", error)
    return []
  }
}

export async function loadMemberData(slug: string): Promise<{ data: MemberMetadata; content: string } | null> {
  try {
    const filePath = path.join(process.cwd(), "mahasiswa", `${slug}.mdx`)
    const fileContent = fs.readFileSync(filePath, "utf-8")
    const { data, content } = matter(fileContent)
    return { data: data as MemberMetadata, content }
  } catch (error) {
    console.error(`[v0] Error loading member data for ${slug}:`, error)
    return null
  }
}
