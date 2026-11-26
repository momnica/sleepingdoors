<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Use the shared Logo component for all site branding, backed by the transparent raster asset derived from the original upload; this keeps every placement consistent without redrawing the artwork.
- Compose the final invitation with the FinalInvitation component and independent image elements, keeping editable copy and instant-photo frames separate from the assets so each can be adjusted without regenerating a full banner.
- Keep the survey purpose acknowledgement separate from tracking consent and validate it before the demo starts; completed survey answers are stored anonymously in the survey_responses table (insert-only for visitors).
- Keep the cookie and privacy notice on a dedicated content route linked from both the landing and survey so it remains accessible before participation.
