export const profile = {
  name: 'Euisoo Jung',
  bio: "Hello! I'm Euisoo Jung (정의수), an M.S. student in the Department of Industrial & Systems Engineering at KAIST.",
  cvUrl: '', // Add the PDF to website/public and set its path here.
  email: 'jyssys@gmail.com',
  linkedin: 'https://www.linkedin.com/in/euisoo-jung-5975a0243/',
  scholar: 'https://scholar.google.com/citations?user=KpCOvqwAAAAJ&hl=ko',
};

export const publications = [
  {
    id: 'hybridiff',
    title: 'Accelerating Diffusion via Hybrid Data-Pipeline Parallelism Based on Conditional Guidance Scheduling',
    authors: ['Euisoo Jung', 'Byunghyun Kim', 'Hyunjin Kim', 'Seonghye Cho', 'Jae-Gil Lee'],
    correspondingAuthor: 'Jae-Gil Lee',
    badge: 'CVPR',
    venue: 'The IEEE/CVF Conference on Computer Vision and Pattern Recognition',
    year: 2026,
    image: '/hybridiff.png',
    pdf: 'https://openaccess.thecvf.com/content/CVPR2026/papers/Jung_Accelerating_Diffusion_via_Hybrid_Data-Pipeline_Parallelism_Based_on_Conditional_Guidance_CVPR_2026_paper.pdf',
    code: 'https://github.com/kaist-dmlab/Hybridiff',
  },
];
